---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
description: ""
version: "0.1.0"
status: "wip"              # stable | beta | alpha | testing | wip | deprecated | submitted
#platform: "Bolt Launcher"
lastmod: {{ now.Format "2006-01-02" }}
weight: 10
featured: false
draft: true

download: ""
source: ""
issues: ""
changelogUrl: ""

requires: []
permissions: []
dataUsage: []

changelog:
  - version: "0.1.0"
    date: {{ now.Format "2006-01-02" }}
    changes:
      - "Initial release."
---

## What it does

## Installation

## Usage

## Troubleshooting
