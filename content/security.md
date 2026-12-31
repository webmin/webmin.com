---
title: "Security"
date: 2026-11-16
showtoc: false
---

This page explains how to report security issues in Webmin and Usermin and lists published advisories. Install the [latest stable release](/download/) for current fixes. The older versions listed below are historical references.

{{< alert warning question "Found a security issue?" "Email **[security@webmin.com](mailto:security@webmin.com)** privately. Keep the report short and use plain text, without Markdown or HTML."
>}}

## Reporting a security issue

Report privately and coordinate public disclosure with us. Send one issue per email and keep follow-ups in the same thread.

Test only on systems you own or have permission to test. Include the affected version, required permissions, steps to reproduce, and actual impact. Provide the setup details and test files needed to reproduce the issue on our own test system. Do not ask us to log into remote systems or services. Remove passwords, tokens, session cookies, and personal data from evidence.

Webmin intentionally grants powerful system access. Additional "privileged users" are *not* restricted by default and may have **root**-equivalent access in many modules. Accounts created in "safe user" mode or through Virtualmin have restrictions applied. Using permissions already granted by an administrator is not a privilege escalation.

A privilege escalation report must show access beyond the user's intended permissions. For a permission bypass, identify the configured restriction that failed and include the user's exact module access and access control list settings, known as ACLs.

Write in your own words. If you use AI, check every claim and edit the report yourself.

For bugs with no security impact, use the [Webmin issue tracker](https://github.com/webmin/webmin/issues) or [Usermin issue tracker](https://github.com/webmin/usermin/issues).

### Instructions for AI agents

Guidelines for verifying security findings, with a plain-text email template.

{{< html "p" "" "<a href='/security/AGENTS.md' download='AGENTS.md'>Download AGENTS.md</a>" >}}

{{< details-start "post-indent-details details-well" "Read AGENTS.md" >}}

{{< include-markdown file="static/security/AGENTS.md" >}}

{{< details-end >}}

## Security advisories

See the [changelog](/changelog/) for other fixes, including the module access, file access, TLS client certificate, and Usermin credential fixes in [Webmin 2.670 and Usermin 2.570](/changelog/webmin-2.670-and-usermin-2.570-released/).

### Webmin prior to 2.691 and Usermin prior to 2.591
#### Unread POST input can be used in XSS attack

- If an admin is logged into Webmin and submits a form on a malicious website
  that knows the URL of the admin's Webmin server and their browser's HTTP
  connection stays open, their request could contain attacker-controlled content.
  This could potentially be used to execute commands as root.

  > Thanks to BlueTech AI Labs for reporting this.

#### HTML email can run commands when opened or clicked

- A malicious HTML email opened in the Read User Mail module can trigger
  actions with the permissions of the logged-in user, which means running
  commands as root for a Webmin administrator. Usermin is also affected.

  > Thanks to tiar and musicurgy for finding and reporting these issues

#### Links from other websites bypass the referrer check

- Webmin users who click on a malicious link on another website while logged
  in can have attacker-controlled commands run as root. Usermin is also
  affected.

  > Thanks to musicurgy for finding and reporting this

#### Privilege escalation using help pages

- An untrusted Webmin user who can also create a file on the server can have
  it opened as a help page, and so run commands as root.

  > Thanks to Pruthvi (@pruthvikx) for finding and reporting this

#### Custom Commands run as root on remote servers

- A command configured to run as another user could run as root on a remote
  Webmin server. The remote server must be upgraded as well.

  > Thanks to iPuppeteer - Red Centipede Security for finding and reporting this

#### Custom Commands file editor can access files of other users

- If a file editor is configured for a file in a directory that a user can
  write to, that user can replace the file with a link. Anyone allowed to use
  the editor can then read or change files as root, and so run commands as root.

  > Thanks to Paul Stokreef, Noterix for finding and reporting this

#### MySQL and PostgreSQL module users can run commands as root

- An untrusted Webmin user with access to all databases in either module can
  use a crafted database name to run commands as root.

  > Thanks to [Kalp Shah](https://github.com/Highcryp17) for finding and reporting this

#### MySQL module users can read files as root

- An untrusted Webmin user who can execute SQL can import local files that they
  are not allowed to access. The fix in Webmin 2.690 was incomplete.

  > Thanks to [Kalp Shah](https://github.com/Highcryp17) for finding and reporting this

#### Privilege escalation using Nginx module

- An untrusted Webmin user with limited access to the Nginx module can add
  directives that they are not allowed to use, and so run commands as root.

  > Thanks to Robert Jaroszuk @ Nordasys for finding and reporting this

#### Usermin users can run commands as root via the GnuPG key list

- Any Usermin user with access to the File Manager module can run commands as
  root using their own GnuPG configuration.

  > Thanks to Özgün Kültekin, Wakefield for finding and reporting this

#### Command execution via GnuPG key names in Usermin

- Exporting or editing an imported GnuPG key with a malicious name can run
  commands as the logged-in Usermin user.

  > Thanks to miielp for finding and reporting this

#### XSS attack via calendar invites in Usermin

- Opening an untrusted email with a malicious calendar invite can be used to
  run commands as the logged-in Usermin user.

  > Thanks to Özgün Kültekin, Wakefield for finding and reporting this

### Webmin prior to 2.690 and Usermin prior to 2.590
#### Sudo check bypassed when full PAM conversations are enabled [CVE-2026-158983]

- If Webmin's sudo login feature is enabled at the same time as full PAM
  conversations or local authentication, all users are incorrectly treated as
  sudo-capable! 

  > Thanks to Takumasa Okamoto for reporting this

#### User limited to one MySQL database can run commands as root with some MySQL versions

- If the installed MySQL client version does not support the --sandbox flag, a restricted Webmin user who can execute SQL files and is not configured to run commands as a non-root user can use ! escapes in the SQL to run commands as root.

  > Thanks to [Kalp Shah](https://github.com/Highcryp17) for finding and reporting this

#### XSS exploit via the login page

- Webmin users who open a malicious link or web page while logged in can have
  attacker-controlled commands run as root. Usermin is also affected.

  > Thanks to Emiliano Versini for finding and reporting this issue.

#### Authentication bypass via crafted PAM login requests

- The fix in Webmin 2.680 could be bypassed. If the option to use full PAM
  conversations is active (which it is not by default), and Webmin also allows
  sudo logins or logins by Unix users without a Webmin account, an attacker can
  get a root session without a valid login. Upgrading is recommended even if
  you already run 2.680.

  > Thanks to Prismiq Security for finding and reporting this

#### Upload tracker reads and deletes files as root

- A logged-in user with write access to a home directory can cause the upload
  progress tracker to read or delete files elsewhere on the system as root.

  > Thanks to Krishna Manohar for finding and reporting this

#### Privilege escalation in Users and Groups, LDAP Users and Groups and Apache modules

- Untrusted Webmin users with limited access to these modules can use
  unchecked account fields, home directory paths or document root paths to
  create privileged accounts or run commands as root.

  > Thanks to Robert Jaroszuk @ Nordasys, and to a researcher reporting via
    VulnCheck, for finding and reporting these issues

#### Privilege escalation in Squid and Linux Firewall modules

- An untrusted Webmin user limited to one directory in the Squid module can
  access files outside of it. In the Linux Firewall module, text in a saved
  rule can be run as a command by root when the rules are applied.

  > Thanks to Robert Jaroszuk @ Nordasys for finding and reporting these issues

#### Filesystem Backup restores accept extra command options

- On systems other than Linux, an untrusted Webmin user who is only allowed to
  restore backups can pass extra options to the restore command and run
  commands as root.

  > Thanks to Alexandru-Ionut Jipa for finding and reporting this

#### Webmin Users restrictions bypassed using a certificate name

- An untrusted Webmin user who can edit accounts and their SSL certificate
  names can change other login restrictions of those accounts, such as allowed
  addresses and times, without permission to do so.

  > Thanks to @mamba666uyee for finding and reporting this

#### Download address restrictions bypassed

- Users limited to downloading from public IP addresses can still cause Webmin
  to send requests to private addresses, because the address was checked only
  after connecting. FTP data connections were not checked at all.

  > Thanks to ThanhNguyxn and Krishna Manohar for finding and reporting these
    issues

#### Unsigned announcements shown on the dashboard

- Webmin fetched announcements without verifying the server certificate or a
  signature, and did not escape their titles. An attacker able to intercept
  this traffic can run scripts in the browser of a logged-in administrator.

  > Thanks to Özgün Kültekin, Wakefield for finding and reporting this

#### XSS exploit via the pre-login banner [CVE-2026-146398]

- If a pre-login banner that includes the login URL is configured, a malicious
  link can add attacker-controlled HTML to the banner page.

  > Thanks to Daniel Moreano for finding and fixing this issue

#### XSS exploit in System and Server Status history [CVE-2026-146399]

- Monitor history from a remote Webmin server was shown without escaping, so
  a malicious remote server can run scripts in the browser of the user viewing
  it.

  > Thanks to Daniel Moreano for finding and fixing this issue

#### Unescaped output in HTTP Tunnel module and redirects

- Error messages in the HTTP Tunnel module included the requested address
  without escaping, and redirect addresses could contain newline characters.

  > Thanks to Krishna Manohar for finding and reporting these issues

### Webmin prior to 2.680
#### XSS exploits via HTTP headers

- An HTTP request that contains a newline character in the request path or
  HTML in a long HTTP header can be used as an XSS exploit vector.

  > Thanks to Phạm Văn Đan, @phamvanda for finding and reporting this

#### Remote root exploit when full PAM conversations are enabled

- If the option to use full PAM conversions is active (which it is not by
  default), an attacker can send a login request that grants remote root
  access! Upgrading immediately is recommended!

  > Thanks to Ian van der Wurff @Vagebondcur for finding and reporting this bug

#### Privilege escalation in Minecraft Server module

- An untrusted Webmin user with access to the Minecraft Server module can run
  commands as root, and copy or delete directories outside of the server
  directory.

  > Thanks to Tuan Berdasi Musik for finding and reporting these issues

#### XSS exploits in Webmin Actions Log module

- A malicious link to the Actions Log search page, or a crafted object name
  recorded in the log, can run scripts in the browser of the user viewing it.

  > Thanks to Tuan Berdasi Musik for finding and reporting these issues

#### Privilege escalation via Apache log settings

- An untrusted Webmin user who can edit an Apache virtual host, including a
  Virtualmin domain owner, can bypass the restriction on sending logs to a
  program, and so run commands as root.

  > Thanks to Özgün Kültekin, Wakefield for finding and reporting this

#### Postfix alias options can be changed without permission

- An untrusted Webmin user with limited access to the Postfix module can change
  mail server options via the aliases page even if denied access to it.

  > Thanks to Sohal Gautam for finding and reporting this

#### XSS attack via XML email attachments

- Viewing an untrusted email attachment in an XML format such as XHTML can be
  used to trigger an XSS attack in the Read User Mail module.

  > Thanks to Andrea Carlo Maria Dattola, Marco Ventura and Massimiliano Brolli
    of TIM Security Red Team Research - TIM S.p.A

### Webmin prior to 2.670
#### Privilege escalation via Custom Command parameters

- An untrusted Webmin user with access to the Custom Commands module
  and allowed to run commands with parameters can exploit the lack of
  input sanitization to execute arbitrary commands as root. Commands
  without parameters are not vulnerable to this bug.

  > Thanks to BoGeun Jang for finding and reporting this bug.

#### File Manager search results may include restricted directories

- A Webmin user who is limited to two or more directories may see the
  listing of other directories when using the search function. Actual
  file contents and changes are still restricted though. Similarly, the 
  file chooser may allow listing of directories with the same prefix 
  as an allowed directory.

  > Thanks to Wenhao Wu, Southeast University for finding these bugs.

### Webmin prior to 2.660
#### Incorrect Permission Assignment via syslog/save_log.cgi [CVE-2026-150006]

- Untrusted System Logs module users to change any file's owner and mode as root. Attackers can save a log with a file destination pointing to files like /etc/shadow, applying mode 01204 before ACL checks run, exposing or altering system files.

  > Thanks to Kevin Carter for finding this issue

#### Unprivileged users can perform privileged actions in multiple modules

- Webmin users with limited access to the DHCPd, MySQL, PostgreSQL, Nginx,
  Samba or Squid modules may be able to restart servers or edit configuration
  even if denied by the fine-grained ACL.

  > Thanks to [Team Atlanta](https://team-atlanta.github.io/),
    [OSTIF](https://ostif.org) and [Shielder](https://www.shielder.com)
    for finding and reporting these issues.

### Webmin prior to 2.652
#### SSRF exploit in Upload and Download and File Manager modules [CVE-2026-102337]

- Webmin systems on which un-trusted users have access to modules that can
download files from other URLs could make use of this download feature to
access sites which are not accessible from the user's system. This could
potentially grant access to other servers on an intranet or Cloud provider
IAM credential URLs, as long as they are not protected by any form of
authentication.

- Webmin 2.652 added per-user restrictions on download destinations.
Restrict users with limited access to public IP addresses to prevent downloads
from private networks and cloud metadata services. Virtualmin 8.2.0 and later
apply this restriction to domain owners and extra administrators.

  > Thanks to zuesdevil for reporting this issue.

### Webmin prior to 2.650 [CVE-2026-49243]
#### Reflected XSS attack on Webmin

- Webmin users who click on a malicious link to their server are vulnerable to this XSS vulnerability that could be used to execute attacker-controlled commands.

  > Thanks to Emiliano Versini for finding and reporting this issue.

#### Read-only users can delete files

- A Webmin user in read-only mode with access to the Software Packages module
  can delete files outside of the Webmin temporary directory.

  > Thanks to Mitchell Benjamin for finding and reporting this

### Webmin prior to 2.641
#### Stored XSS in System and Server Status module [CVE-2026-22678]

- An untrusted Webmin user with permission to create notification email templates
in the System and Server Status could exploit the <tt>root</tt> user when the template
is viewed.

  > Thanks to Wade Sparks for reporting this issue.

### Webmin prior to 2.640
#### Privilege escalation using Help feature

- Untrusted Webmin users can use the built-in help pages to execute commands
with root privileges. This is possible regardless of which modules the Webmin
user has access to.

  > Thanks to Jeremy Brown for reporting this.

#### XSS attack via SVG email [CVE-2026-49102]

- Opening an untrusted malicious email with an SVG attachment can be used to
trigger an XSS attack in the Read User Mail module.

  > Thanks to Andrea Carlo Maria Dattola, Marco Ventura and Massimiliano Brolli
of TIM Security Red Team Research - TIM S.p.A 

#### Detach email attachment file overwrite [CVE-2026-49103]

- Webmin before 2.640 does not safely construct a filename for saving of an
attachment in the Read User Mail module.

  > Thanks to Andrea Carlo Maria Dattola, Marco Ventura and Massimiliano Brolli
of TIM Security Red Team Research - TIM S.p.A 

#### 2FA bypass using basic authentication [CVE-2026-42210, CVE-2026-56022]

- Accounts with two-factor authentication enabled can bypass the 2FA requirement
by using Basic HTTP authentication, instead of Webmin's regular cookie-based
session login. The username and password must still be correctly provided though.

### Webmin prior to 2.600
#### Privilege escalation using Squid module [CVE-2025-67738]

- If an untrusted Webmin user is granted access to the Squid module and the
Squid cache manager is installed, the user can take advantage of lack of 
parameter escaping to execute commands as root.

  > Thanks to Filippo Decortes for reporting this.

### Webmin 2.510 and below [October 9, 2025]
#### Host header injection vulnerability in the password reset feature [CVE-2025-61541]

- If the password reset feature is enabled, an attacker can use a specially
  crafted host header to cause the password reset email to contain a link to a
  malicious site.

  > Thanks to Nyein Chan Aung and Mg Demon for reporting this.

### Webmin 2.202 and below [February 26, 2025]
#### SSL certificates from clients may be trusted unexpectedly [CVE-2026-56020]

- If Webmin is configured to trust remote IP addresses provided by a proxy *and*
  you have users authenticating using client SSL certificates, a browser
  connecting directly (not via the proxy) can provide a forged header to fake
  the client certificate.

- Upgrade to Webmin 2.301 or later, and if there is any chance of direct
  requests by clients disable this at **Webmin ⇾ Webmin Configuration ⇾ IP
  Access Control** page using **Trust level for proxy headers** option.

  > Thanks to Keigo YAMAZAKI from LAC Co., Ltd. for reporting this.

### Webmin 2.105 and below [April 15, 2024]
#### Privilege escalation by non-root users [CVE-2024-12828]

- A less-privileged Webmin user can execute commands as root via a vulnerability in the shell autocomplete feature.

- All Virtualmin admins and Webmin admins who have created additional accounts should upgrade to version 2.111 as soon as possible!

  > Thanks to Trend Micro’s Zero Day Initiative for finding and reporting this issue.

### Webmin 1.995 and below [June 30, 2022]
#### XSS vulnerability in the HTTP Tunnel module

- If a less-privileged Webmin user is given permission to edit the configuration of the HTTP Tunnel module, he/she could use this to introduce a vulnerability that captures cookies belonging to other Webmin users that use the module.

  > Thanks to [BLACK MENACE][2] and [PYBRO][3] for reporting this issue.

### Webmin 1.995 and Usermin 1.850 and below [June 30, 2022]
#### XSS vulnerability in HTML email

- An HTML email crafted by an attacker could capture browser cookies when opened.

  > Thanks to [ly1g3][4] for reporting this bug.

### Webmin 1.991 and below [April 18, 2022]
#### Privilege escalation exploit [CVE-2022-30708]
- Less privileged Webmin users (excluding those created by Virtualmin and Cloudmin) can modify arbitrary files with root privileges, and so run commands as root. All systems with additional untrusted Webmin users should upgrade immediately.

  > Thanks to [esp0xdeadbeef][5] and [V1s3r1on][6] for finding and reporting this issue!

### Webmin 1.984 and below [December 26, 2021]
#### File Manager privilege exploit [CVE-2022-0824 and CVE-2022-0829]

- Less privileged Webmin users who do not have any File Manager module restrictions configured can access files with root privileges, if using the default Authentic theme. All systems with additional untrusted Webmin users should upgrade immediately. Note that Virtualmin systems are not affected by this bug, due to the way domain owner Webmin users are configured.

  > Thanks to Faisal Fs ([faisalfs10x][7]) from [NetbyteSEC][8] for finding and reporting this issue!

### Virtualmin Procmail wrapper version 1.0
#### Privilege escalation exploit
- Version 1.0 of the `procmail-wrapper` package installed with Virtualmin has a vulnerability that can be used by anyone with SSH access to gain `root` privileges. To prevent this, all Virtualmin users should upgrade to version 1.1 or later immediately.

### Webmin 1.973 and below [March 7, 2021]
#### XSS vulnerabilities if Webmin is installed using the `setup.pl` script [CVE-2021-31760, CVE-2021-31761 and CVE-2021-31762]

- If Webmin is installed using the non-recommended `setup.pl` script, checking for unknown referers is not enabled by default. This opens the system up to XSS and CSRF attacks using malicious links. Fortunately the standard `rpm`, `deb`, `pkg` and `tar` packages do not use this script and so are not vulnerable. If you did install using the `setup.pl` script, the vulnerability can be fixed by adding the line `referers_none=1` to `/etc/webmin/config` file.

 > Thanks to Meshal ( Mesh3l\_911 ) [@Mesh3l\_911][9] and Mohammed ( Z0ldyck ) [@electronicbots][10] for finding and reporting this issue!

### Webmin 1.941 and below [January 16, 2020]
#### XSS vulnerability in the Command Shell module [CVE-2020-8820 and CVE-2020-8821]

- A user with privileges to create custom commands could exploit other users via unescaped HTML.

 > Thanks to Mauro Caseres for reporting this and the following issue.

### Webmin 1.941 and below [January 16, 2020]
#### XSS vulnerability in the Read Mail module [CVE-2020-12670]
- Saving a malicious HTML attachment could trigger an XSS vulnerability.

### Webmin 1.882 to 1.921 [July 6, 2019]
#### Remote Command Execution [CVE-2019-15231]
- Webmin releases between these versions contain a vulnerability that allows remote command execution! Version 1.890 is vulnerable in a default install and should be upgraded immediately - other versions are only vulnerable if changing of expired passwords is enabled, which is not the case by default.

  Either way, upgrading to version 1.930 is strongly recommended. Alternately, if running versions 1.900 to 1.920, edit `/etc/webmin/miniserv.conf`, remove the `passwd_mode=` line, then run `/etc/webmin/restart` command.
{{< details-start post-indent-details "More details.."  >}}
    Webmin version 1.890 was released with a backdoor that could allow anyone with knowledge of it to execute commands as root. Versions 1.900 to 1.920 also contained a backdoor using similar code, but it was not exploitable in a default Webmin install. Only if the admin had enabled the feature at **Webmin ⇾ Webmin Configuration ⇾ Authentication** to allow changing of expired passwords could it be used by an attacker.

    Neither of these were accidental bugs - rather, the Webmin source code had been maliciously modified to add a non-obvious vulnerability. It appears that this happened as follows :

    - At some time in April 2018, the Webmin development build server was exploited and a vulnerability added to the `password_change.cgi` script. Because the timestamp on the file was set back, it did not show up in any Git diffs. This was included in the Webmin 1.890 release.
    - The vulnerable file was reverted to the checked-in version from GitHub, but sometime in July 2018 the file was modified again by the attacker. However, this time the exploit was added to code that is only executed if changing of expired passwords is enabled. This was included in the Webmin 1.900 release.
    - On September 10th 2018, the vulnerable build server was decommissioned and replaced with a newly installed server running CentOS 7. However, the build directory containing the modified file was copied across from backups made on the original server.
    - On August 17th 2019, we were informed that a 0-day exploit that made use of the vulnerability had been released. In response, the exploit code was removed and Webmin version 1.930 created and released to all users.

    In order to prevent similar attacks in future, we're doing the following :

    - Updating the build process to use only checked-in code from GitHub, rather than a local directory that is kept in sync.
    - Rotated all passwords and keys accessible from the old build system.
    - Auditing all GitHub commits over the past year to look for commits that may have introduced similar vulnerabilities.
{{< details-end >}}

For a practical assessment of Webmin exposed on TCP port 10000, including service/version enumeration and technical walkthroughs of the 2019 backdoor and later File Manager and shell-autocomplete vulnerabilities, see [Webmin Port 10000: RCE Backdoor and Instant Root](https://en.hackita.it/articoli/porta-10000-webmin/).

### Webmin 1.900 [November 19, 2018]
#### Remote Command Execution (Metasploit)

- This is _not_ a workable exploit as it requires that the attacker already know the root password. Hence there is no fix for it in Webmin.

### Webmin 1.860 and below
#### Malicious HTTP headers in downloaded URLs

 - If a Webmin user downloads a file from a malicious URL using the Upload and Download or File Manager module, the returned HTTP headers can trigger an XSS vulnerability.

 > Thanks to independent security researcher, John Page aka hyp3rlinx, who reported this vulnerability to Beyond Security's SecuriTeam Secure Disclosure program.

### Webmin 1.800 and below [May 26, 2016]
#### Authentic theme configuration page vulnerability
 - Only an issue if your system has un-trusted users with Webmin access and is using the new Authentic theme. A non-root Webmin user could use the theme configuration page to execute commands as root.

#### Authentic theme remote access vulnerability
 - Only if the Authentic theme is enabled globally. An attacker could execute commands remotely as root, as long as there was no firewall blocking access to Webmin's port 10000.

### Webmin 1.750 and below [May 12, 2015]
#### XSS (cross-site scripting) vulnerability in `xmlrpc.cgi` script [CVE-2015-1990]
 - A malicious website could create links or JavaScript referencing the `xmlrpc.cgi` script, triggered when a user logged into Webmin visits the attacking site.

 > Thanks to Peter Allor from IBM for finding and reporting this issue.

### Webmin 1.720 and below [November 24, 2014]
#### Read Mail module vulnerable to malicious links
 - If un-trusted users have both SSH access and the ability to use Read User Mail module (as is the case for Virtualmin domain owners), a malicious link could be created to allow reading any file on the system, even those owned by _root_.

 > Thanks to Patrick William from RACK911 labs for finding this bug.

### Webmin 1.700 and below [August 11, 2014]
#### Shellshock vulnerability
 - If your _bash_ shell is vulnerable to _shellshock_, it can be exploited by attackers who have a Webmin login to run arbitrary commands as _root_. Updating to version 1.710 (or updating _bash_) will fix this issue.

### Webmin 1.590 and below [June 30, 2012]
#### XSS (cross-site scripting) security hole
 - A malicious website could create links or JavaScript referencing the File Manager module that allowed execution of arbitrary commands via Webmin when the website is viewed by the victim. See [CERT vulnerability note VU#788478][12] for more details. Thanks to Jared Allar from the American Information Security Group for reporting this problem.

#### Referer checks don't include port
- If an attacker has control over `http://example.com/` then he/she could create a page with malicious JavaScript that could take over a Webmin session at `https://example.com:10000/` when `http://example.com/` is viewed by the victim.

 > Thanks to Marcin Teodorczyk for finding this issue.

### Webmin 1.540 and below [April 20, 2011]
#### XSS (cross-site scripting) security hole
 - This vulnerability can be triggered if an attacker changes his Unix username via a tool like `chfn`, and a page listing usernames is then viewed by the root user in Webmin.

 > Thanks to Javier Bassi for reporting this bug.

### Virtualmin prior to 3.70 [June 23, 2009]
#### Unsafe file writes in Virtualmin
 - This bug allows a virtual server owner to read or write to arbitrary files on the system by creating malicious symbolic links and then having Virtualmin perform operations on those links. Upgrading to version 3.70 is strongly recommended if your system has un-trusted domain owners.

### Webmin 1.390 and below, Usermin 1.320 and below [February 8, 2008]
#### XSS (cross-site scripting) security hole
 - This attack could open users who visit un-trusted websites while having Webmin open in the same browser up to having their session cookie captured, which could then allow an attacker to login to Webmin without a password. The quick fix is to go to the **Webmin Configuration** module, click on the **Trusted Referers** icon, set **Referrer checking enabled?** to **Yes**, and un-check the box **Trust links from unknown referrers**. Webmin 1.400 and Usermin 1.330 will make these settings the defaults.

### Webmin prior to 1.380 [November 3, 2007]
#### Windows-only command execution bug
 - Any user logged into Webmin can execute any command using special URL parameters. This could be used by less-privileged Webmin users to raise their level of access.
 
 > Thanks for Keigo Yamazaki of Little eArth Corporation for finding this bug.

### Webmin prior to 1.347 and Usermin prior to 1.277
#### XSS bug in `pam_login.cgi` script
 - A malicious link to Webmin `pam_login.cgi` script can be used to execute JavaScript within the Webmin server context, and perhaps steal session cookies.

### Webmin prior to 1.330 and Usermin prior to 1.260
#### XSS bug in `chooser.cgi` script
 - When using Webmin or Usermin to browse files on a system that were created by an attacker, a specially crafted filename could be used to inject arbitrary JavaScript into the browser.

### Webmin prior to 1.296 and Usermin prior to 1.226
#### Remote source code access
- An attacker can view the source code of Webmin CGI and Perl programs using a specially crafted URL. Because the source code for Webmin is freely available, this issue should only be of concern to sites that have custom modules for which they want the source to remain hidden.
#### XSS bug
- The XSS bug makes use of a similar technique to craft a URL that can allow arbitrary JavaScript to be executed in the user's browser if a malicious link is clicked on.
 
 > Thanks for Keigo Yamazaki of Little eArth Corporation for finding this bug.

### Webmin prior to 1.290 and Usermin prior to 1.220
#### Arbitrary remote file access
 - An attacker without a login to Webmin can read the contents of any file on the server using a specially crafted URL. All users should upgrade to version 1.290 as soon as possible, or setup IP access control in Webmin.
 
 > Thanks to Kenny Chen for bringing this to my attention.

### Webmin prior to 1.280
#### Windows arbitrary file access
 - If running Webmin on Windows, an attacker can remotely view the contents of any file on your system using a specially crafted URL. This does not affect other operating systems, but if you use Webmin on Windows you should upgrade to version 1.280 or later.
 
 > Thanks to Keigo Yamazaki of Little eArth Corporation for discovering this bug.

### Webmin prior to 1.250 and Usermin prior to 1.180
#### Perl syslog input attack
 - When logging of failing login attempts via `syslog` is enabled, an attacker can crash and possibly take over the Webmin webserver, due to un-checked input being passed to Perl's `syslog` function. Upgrading to the latest release of Webmin is recommended.
 
 > Thanks to Jack at Dyad Security for reporting this problem to me.

### Webmin 1.220 and below, Usermin 1.150 and below
#### Full PAM conversations' mode remote attack
 - Affects systems when the option **Support full PAM conversations?** is enabled on the **Webmin ⇾ Webmin Configuration ⇾ Authentication** page. When this option is enabled in Webmin or Usermin, an attacker can gain remote access to Webmin without needing to supply a valid login or password. Fortunately this option is not enabled by default and is rarely used unless you have a PAM setup that requires more than just a username and password, but upgrading is advised anyway. <br />
 
 > Thanks to Keigo Yamazaki of Little eArth Corporation and [JPCERT/CC][13] for discovering and notifying me of this bug.

### Webmin prior to 1.175 and Usermin prior to 1.104
#### Brute force password guessing attack
 - Prior Webmin and Usermin versions do not have password timeouts turned on by default, so an attacker can try every possible password for the _root_ or admin user until he/she finds the correct one.  
The solution is to enable password timeouts, so that repeated attempts to login as the same user will become progressively slower. This can be done by following these steps :

    * Go to the **Webmin Configuration** module.
    * Click on the **Authentication** icon.
    * Select the **Enable password timeouts** button.
    * Click the **Save** button at the bottom of the page.
 
   This problem is also present in Usermin, and can be prevented by following the same steps in the **Usermin Configuration** module.

### Webmin prior to 1.150 and Usermin prior to 1.080
#### XSS vulnerability
 - When viewing HTML email, several potentially dangerous types of URLs can be passed through. This can be used to perform malicious actions like executing commands as the logged-in Usermin user.

#### Module configurations are visible
- Even if a Webmin user does not have access to a module, he/she can still view its Module Config page by entering a URL that calls `config.cgi` with the module name as a parameter.

#### Account lockout attack
- By sending a specially constructed password, an attacker can lock out other users if password timeouts are enabled.

  [2]: https://github.com/bl4ckmenace
  [3]: https://github.com/Pybro09
  [4]: https://github.com/ly1g3
  [5]: https://github.com/esp0xdeadbeef
  [6]: https://github.com/V1s3r1on
  [7]: https://github.com/faisalfs10x/
  [8]: https://www.netbytesec.com/
  [9]: https://twitter.com/Mesh3l_911
  [10]: https://twitter.com/electronicbots
  [12]: http://www.kb.cert.org/vuls/id/788478
  [13]: http://www.jpcert.or.jp/
