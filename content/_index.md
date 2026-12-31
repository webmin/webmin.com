---
title: "Webmin"
modules:
  - title: System
    icon: sliders
    pages:
      - users-and-groups
      - disk-and-network-filesystems
      - software-package-updates
      - systemd-services-and-units
      - scheduled-cron-jobs
      - system-logs
  - title: Servers
    icon: server
    pages:
      - apache-webserver
      - nginx-webserver
      - bind-dns-server
      - mysql-database-server
      - postfix-mail-server
      - ssh-server
  - title: Networking
    icon: web
    pages:
      - network-configuration
      - firewalld
      - nftables
      - fail2ban-intrusion-detector
      - bandwidth-monitoring
      - nfs-exports
  - title: Tools
    icon: terminal
    pages:
      - terminal
      - file-manager
      - custom-commands
      - php-configuration
      - system-and-server-status
      - upload-and-download
  - title: Hardware
    icon: disk
    pages:
      - partitions-on-local-disks
      - logical-volume-management
      - linux-raid
      - smart-drive-status
      - printer-administration
      - system-time
  - title: Cluster
    icon: cluster
    pages:
      - cluster-software-packages
      - cluster-users-and-groups
      - cluster-shell-commands
      - cluster-copy-files
      - cluster-cron-jobs
      - cluster-webmin-servers
  - title: Webmin
    icon: user-check
    pages:
      - webmin-users
      - webmin-configuration
      - webmin-actions-log
      - webmin-servers-index
      - backup-configuration-files
      - usermin-configuration
  - title: Your own
    icon: puzzle
    pages:
      - /docs/development/creating-modules
      - /docs/development/creating-themes
      - /docs/development/creating-scheduled-cron-jobs
      - /docs/development/xml-rpc-calls
      - /docs/development/translations
      - /docs/reference/webmin-command-line
products:
  - title: Usermin
    icon: webmin
    url: /usermin/
    text: "Webmail, password changes, files and databases for the regular users of your server. They never need root access."
  - title: Virtualmin
    icon: virtualmin
    url: /virtualmin/
    text: "Web hosting for one domain or thousands. Each domain gets its website, mail, DNS, databases and SSL certificate in one step."
  - title: Cloudmin
    icon: cloudmin
    url: /cloudmin/
    text: "Virtual machines on hardware you control. Create, resize and manage them from the same kind of interface."
---

{{< index-intro >}}

{{< index-modules >}}

{{< index-source >}}

{{< index-products >}}

{{< index-install >}}
