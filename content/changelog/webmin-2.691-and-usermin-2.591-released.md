---
title: "Webmin 2.691 and Usermin 2.591 released"
date: 2026-12-30
tags: ["changelog", "webmin-changelog", "usermin-changelog"]
---
* Update HTTP file downloads to use the standard buffer size instead of reading 1 KB at a time
* Fix MiniServ to accept only `GET` and `HEAD` requests for static files
* Fix MiniServ treating leftover data as a new request
* Fix validation for MiniServ logout IDs
* Fix requests from HTML emails, plain-text emails and HTML attachments being trusted as actions by the logged-in user
* Fix links from other websites being reopened as trusted Webmin pages
* Fix Custom Commands running as root on remote servers instead of as the configured user
* Fix Custom Commands file editor following links in user directories, which let users read and change files as root
* Fix temporary copies of locked files being readable and writable by other users
* Fix path traversal in help pages, which let restricted users run commands as root
* Fix unescaped form values on the partition deletion page
* Fix HTML email loading external stylesheets and fonts, and printing images that the user had blocked
* Fix database names being read as client options or connection settings in the MySQL/MariaDB and PostgreSQL modules, which let restricted users run commands as root and broke databases with `:` or `=` in their names
* Fix MySQL/MariaDB client configuration overriding the local file import restriction, which let restricted users read files on the server
* Fix MySQL/MariaDB imports, SQL file execution, backups and shutdown recording the database password in the Webmin Actions Log when it is passed on the command line
* Fix PostgreSQL queries and SQL files running in the wrong database, and backups and restores failing, when an SSL mode is set
* Fix restricted module permission defaults for one Webmin user being applied to other users checked in the same request
* Fix stray closing anchor tags in disabled page flipper links [#2982](https://github.com/webmin/webmin/pull/2982)
* Fix Nginx quoting errors that let restricted users add unauthorized directives
* Fix missing images in HTML email after an embedded image
* Fix image blocking in HTML email changing alt text and URLs or leaving empty placeholders
* Fix HTML emails running actions as the logged-in user when opened, such as emptying the inbox
* Fix command injection through GnuPG key names when exporting keys, editing owners or changing trust levels
* Fix links on other websites running scripts in a logged-in user's inbox
* Fix spam messages running scripts or opening pages as the logged-in user through their attachments
* Fix scripts hidden in attachment names running in the image slideshow
* Fix links in plain-text emails acting as the logged-in user, and open web links in a new window
* Fix inline email images loading without a Referer header
* Fix missing images and clipped text in HTML email printouts
* Update the Authentic theme to the latest version with various improvements and security fixes:
  - Fix opening the wrong page after duplicating a tab or switching products
  - Fix icon links ignoring requests to open in a new tab
  - Fix attachment names being interpreted as HTML in icon tooltips
  - Fix opening the default Cloudmin guest in a new tab
  - Fix discarded email drafts remaining in Usermin
  - Fix HTML email printing to keep message content isolated from Webmin and Usermin
  - Fix overlapping buttons in alerts and uneven spacing in forms
  - Fix double borders around schedule lists and table headings
  - Fix uneven row highlighting in nested tables and misaligned arrows for moving rows [webmin#2953](https://github.com/webmin/webmin/issues/2953)
  - Fix "Upgrade Webmin Now" on the dashboard showing "No packages selected" [#1741](https://github.com/webmin/authentic-theme/issues/1741)

---

#### Assets

| File                       | Size | File                       | Size |
| -------------------------- | -----| -------------------------- | ---- |
| **Webmin**                 |      | **Usermin**                |      |
| [webmin-2.691-1.noarch.rpm](https://github.com/webmin/webmin/releases/download/2.691/webmin-2.691-1.noarch.rpm) | 26.1 MB | [usermin-2.591-1.noarch.rpm](https://github.com/webmin/usermin/releases/download/2.591/usermin-2.591-1.noarch.rpm) | 7.3 MB |
| [webmin_2.691_all.deb](https://github.com/webmin/webmin/releases/download/2.691/webmin_2.691_all.deb) | 25.0 MB | [usermin-2.591_all.deb](https://github.com/webmin/usermin/releases/download/2.591/usermin_2.591_all.deb) | 7.6 MB |
| [webmin-2.691.pkg.gz](https://github.com/webmin/webmin/releases/download/2.691/webmin-2.691.pkg.gz) | 36.3 MB | [usermin-2.591.tar.gz](https://github.com/webmin/usermin/releases/download/2.591/usermin-2.591.tar.gz) | 11.4 MB |
| [webmin-2.691.tar.gz](https://github.com/webmin/webmin/releases/download/2.691/webmin-2.691.tar.gz) | 33.2 MB | |
| [webmin-2.691-minimal.tar.gz](https://github.com/webmin/webmin/releases/download/2.691/webmin-2.691-minimal.tar.gz) | 3.7 MB   |
