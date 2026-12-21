---
# ===================== PLUGIN DETAILS =====================
# Everything between the --- lines controls the info box, the
# sidebar, the cards and the changelog. The text BELOW the
# second --- is the documentation page itself.

title: "POF Trading Post"
description: "Buy, sell and trade Player-Owned Farm animals with other players, right from the game client."
version: "0.0.1"
status: "wip"          # stable | beta | alpha | testing | wip | deprecated
lastmod: 2026-12-21        # "Last updated" date shown on the page
weight: 1                  # order in lists (1 = first)
featured: true             # show on the homepage?

# Links (leave as "" to hide the button)
download: ""
source: "https://github.com/keensta/PofTradingPost"
issues: "https://github.com/keensta/PofTradingPost/issues"
changelogUrl: ""           # leave "" to use the changelog list below

requires: ["prettyui"]
permissions: ["trackingAccess", "httpAccess"]

# What the plugin sends/stores. Shown on this page AND on the Privacy page.
dataUsage:
  - "A randomly generated **secret key**, used to identify you to the Trading Post API. Only a hash of it is stored."
  - "Your **Discord ID**, from logging in on this site to get a key. Never shown to other players."
  - "Your **listings and offers** (animal, traits, price) so other players can see them."
  - "Your **display name** — only shown to the other player once an offer is accepted."

# Newest first. Add a new block at the top for each release.
changelog:
  - version: "0.0.1"
    date: 2026-12-09
    changes:
      - "First public test build."
      - "Listings, offers and trades tabs."
      - "Secret key can be copied between PCs from the settings panel."
---

# WIP 

This page is currently a work in progress and changelog and details below are incorrect.

## What it does

POF Trading Post lets you list Player Owned Farm animals you want to sell,
make offers on other players' listings, and see who to meet in game once a
trade is agreed.

## Installation

1. Install the **POF Trading Post** from the RS3 Plugin Hub.
2. Install the **Prettyui** dependency if it didn't auto install.
3. Head to the settings page found in the Plugin Hub Manage section
  and enable `trackingAccess` and `httpAccess` permissions.
4. Log in with Discord on the [account page](/account/) and create a secret key.
5. In the plugin's settings choose **Show Secret Key**, paste it in and press **Set SecretKey**.

Each RuneScape account needs its own key. You can have up to 3 per Discord account.

## Using the plugin

### Creating a listing

Open the Trading Post from the ribbon icon, go to **My Listings** and click
**New listing**. Pick the animal, set a price, and save.

### Making an offer

Browse the **Listings** tab, pick an animal and click **Make offer**. You'll
see the offer in the **Sent** tab until the seller accepts or rejects it.

### Completing a trade

Accepted offers move to the **Trades** tab with the other player's name so
you can meet up in-game.

## Settings

| Setting | What it does |
|---|---|
| Secret key | Identifies you to the server. Get or replace it on the [account page](/account/). **Don't share it.** |
| Reconnect | Retries the connection if the server was unavailable. |

## Troubleshooting

> **"Can't connect to the Trading Post"** — check the plugin has `httpAccess`
> permission, then press **Reconnect** in settings.
