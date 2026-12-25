---
title: "Webmin 2.690 and Usermin 2.590 released"
date: 2026-12-25
tags: ["changelog", "webmin-changelog", "usermin-changelog"]
---

* Add an ACME Certificates module for Certbot and provider settings
* Add socket activation options to systemd unit API
* Add support for importing RFC4716 SSH public keys in Users and Groups when `ssh-keygen` is installed
* Add detection for Pop!_OS 26.04
* Update the Framed Theme with redesigned pages for a cleaner, more contemporary look and better responsiveness
* Fix Debian package upgrades started from Webmin potentially deleting the contents of `/tmp` when `/tmp/.webmin` was missing [#2952](https://github.com/webmin/webmin/issues/2952)
* Fix failed PAM logins being accepted as another user when PAM conversation mode and PAM-only users were both enabled
* Fix the LDAP Client saving the LDAP root password in a readable configuration file on systems that use a separate password file
* Fix restricted URL downloads contacting blocked addresses before checking permissions, including after redirects
* Fix to use only absolute directories when Webmin and Usermin search for programs and shared libraries
* Fix to restrict safe users in Protected Web Directories to their own home directories by default
* Fix Filesystem Backup restores accepting extra command options from users who lack permission to supply them
* Fix temporary file collisions overwriting existing files or changing their permissions
* Fix bulk process signals missing selected processes on FreeBSD and macOS or signaling every permitted process on Linux when none were selected
* Fix action scripts running twice or receiving incomplete form values, and keep multiline object names on one line in the Actions Log
* Fix Certbot requests ignoring the configured ACME account email address
* Fix unescaped host name in HTTP tunnel connection errors
* Fix garbled Japanese system information labels
* Update the Authentic theme to the latest version with various improvements and security fixes:
  - Add rounded corners for buttons, fields, tabs, menus, boxes and tables, on by default with an option to turn it off
  - Add a new default layout for table links, showing each link as a tile with a small icon beside its title
  - Add keyboard shortcut hints to menus in File Manager module
  - Add prefix searches to the sidebar domain selector. For example, `^mail` matches domains starting with `mail`
  - Fix GPG key listing to use the configured Unix user in File Manager module
  - Fix crafted links and forms running scripts on the login page
  - Fix various security issues in File Manager module and other theme features

---

#### Assets

| File                       | Size | File                       | Size |
| -------------------------- | -----| -------------------------- | ---- |
| **Webmin**                 |      | **Usermin**                |      |
| [webmin-2.690-1.noarch.rpm](https://github.com/webmin/webmin/releases/download/2.690/webmin-2.690-1.noarch.rpm) | 26.1 MB | [usermin-2.590-1.noarch.rpm](https://github.com/webmin/usermin/releases/download/2.590/usermin-2.590-1.noarch.rpm) | 7.3 MB |
| [webmin_2.690_all.deb](https://github.com/webmin/webmin/releases/download/2.690/webmin_2.690_all.deb) | 25.0 MB | [usermin-2.590_all.deb](https://github.com/webmin/usermin/releases/download/2.590/usermin_2.590_all.deb) | 7.6 MB |
| [webmin-2.690.pkg.gz](https://github.com/webmin/webmin/releases/download/2.690/webmin-2.690.pkg.gz) | 36.3 MB | [usermin-2.590.tar.gz](https://github.com/webmin/usermin/releases/download/2.590/usermin-2.590.tar.gz) | 11.4 MB |
| [webmin-2.690.tar.gz](https://github.com/webmin/webmin/releases/download/2.690/webmin-2.690.tar.gz) | 33.2 MB | |
| [webmin-2.690-minimal.tar.gz](https://github.com/webmin/webmin/releases/download/2.690/webmin-2.690-minimal.tar.gz) | 3.7 MB   |
