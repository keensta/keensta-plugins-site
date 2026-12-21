// Account page: Discord login and POF Trading Post keys.
// Talks to the /web routes of the pof_api backend. The text is in layouts/_default/account.html.
(function () {
  const api = document.getElementById("account").dataset.api;
  const el = (id) => document.getElementById("acc-" + id);

  const loginErrors = {
    cancelled: "Discord login was cancelled.",
    "new-account": "Your Discord account is too new to make a key. Try again in a few days.",
    failed: "Discord login didn't work. Please try again.",
  };

  function showMessage(text) {
    el("message").textContent = text || "";
    el("message").hidden = !text;
  }

  function showLogin() {
    el("loading").hidden = true;
    el("main").hidden = true;
    el("new").hidden = true;
    el("key").textContent = "";
    el("login").hidden = false;
  }

  async function call(method, path, body) {
    let response;

    try {
      response = await fetch(api + path, {
        method,
        credentials: "include",
        headers: body ? { "Content-Type": "application/json" } : {},
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch {
      throw new Error("Can't reach the server. Please try again later.");
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const error = new Error(data.error || "Something went wrong. Please try again.");
      error.status = response.status;
      throw error;
    }

    return data;
  }

  function showKey(secretKey) {
    el("key").textContent = secretKey;
    el("copy").textContent = "Copy key";
    el("new").hidden = false;
    el("new").focus();
  }

  function keyRow(key) {
    const row = document.createElement("li");
    const about = document.createElement("div");
    const name = document.createElement("strong");
    const note = document.createElement("div");
    const button = document.createElement("button");
    const date = (value) => new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

    // textContent, never innerHTML: display names come from players.
    name.textContent = key.displayName || "Not used yet";
    note.className = "kp-muted";
    note.textContent = key.displayName ? "Last used " + date(key.lastSeenAt) : "Created " + date(key.createdAt);
    button.type = "button";
    button.className = "kp-btn";
    button.textContent = "Regenerate";
    button.setAttribute("aria-label", "Regenerate key: " + name.textContent);
    button.addEventListener("click", () => {
      if (!confirm("Make a new key for this account? The old key stops working straight away. Your listings are kept.")) return;
      run(async () => showKey((await call("POST", "/web/keys/" + key.id + "/regenerate")).secretKey));
    });

    about.append(name, note);
    row.append(about, button);
    return row;
  }

  async function refresh() {
    const data = await call("GET", "/web/keys");
    const full = data.keys.length >= data.maxKeys;

    el("name").textContent = data.username;
    el("count").textContent = data.keys.length + " of " + data.maxKeys;
    el("keys").replaceChildren(...data.keys.map(keyRow));
    el("create").hidden = full;
    el("link").hidden = full;
    el("loading").hidden = true;
    el("login").hidden = true;
    el("main").hidden = false;
  }

  let busy = false;

  // Runs a button's action, then reloads the list. One at a time, so a double click can't make two keys.
  async function run(action) {
    if (busy) return;
    busy = true;
    showMessage("");

    try {
      await action();
      await refresh();
    } catch (error) {
      if (error.status === 401) {
        showLogin();
        showMessage("You've been logged out. Please log in again.");
      } else {
        showMessage(error.message);
      }
    } finally {
      busy = false;
    }
  }

  el("create").addEventListener("click", () => run(async () => showKey((await call("POST", "/web/keys")).secretKey)));

  el("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(el("key").textContent);
      el("copy").textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(el("key"));
      showMessage("Couldn't copy it for you. The key is selected, copy it yourself.");
    }
  });

  el("link-form").addEventListener("submit", (event) => {
    event.preventDefault();
    run(async () => {
      await call("POST", "/web/keys/link", { secretKey: el("link-key").value });
      el("link-key").value = "";
      showMessage("Key linked. It'll keep working in the plugin.");
    });
  });

  el("logout").addEventListener("click", async () => {
    try {
      await call("POST", "/web/logout");
      showMessage("");
      showLogin();
    } catch (error) {
      showMessage(error.message);
    }
  });

  const loginError = new URLSearchParams(location.search).get("error");

  if (loginError) {
    showMessage(loginErrors[loginError] || loginErrors.failed);
    history.replaceState(null, "", location.pathname);
  }

  refresh().catch((error) => {
    showLogin();
    if (error.status !== 401) showMessage(error.message);
  });
})();
