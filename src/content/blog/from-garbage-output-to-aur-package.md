---
title: "From \"Garbage Output\" to Publishing My First AUR Package"
description: "An Epson M105 printer that wouldn't work on Arch turned into a deep dive through the CUPS pipeline — and my first package on the AUR."
pubDate: 2026-02-23
updatedDate: 2026-12-24
tags: ["arch", "linux", "open-source", "cups"]
draft: false
---

Recently, I ran into a problem that many Arch Linux users eventually face: hardware that isn't properly supported out of the box.

In my case, it was my **Epson M105 printer**.

The printer worked fine on other distributions, but on Arch Linux:

- The official repositories did not include the correct driver.
- Printing PDFs resulted in blank pages.
- Some print jobs produced raw PostScript garbage output.

Instead of switching distributions or giving up, I decided to dig deeper.

What started as a printer issue ended with me publishing my first AUR package. This is the complete technical breakdown.

---

## The initial problem

After installing the available Epson drivers from the Arch repositories, I checked whether the M105 driver was available:

```bash
lpinfo -m | grep -i m105
```

It returned nothing relevant. That meant:

- The required PPD (PostScript Printer Description) file was missing.
- The Arch `escpr` package did not include M105 support.

When printing a PDF, I either got blank pages, or raw PostScript text printed on paper:

![Raw PostScript garbage printed on paper instead of the actual document](/blog/aur-package/garbage-output.jpeg)

Clearly, the printer was receiving incorrect data.

## Understanding the CUPS printing pipeline

Before fixing the issue, I needed to understand how printing works on Linux.

The CUPS filter chain typically looks like this:

```text
PDF
 → pdftopdf
 → Ghostscript (gstoraster)
 → Raster data
 → Printer-specific filter
 → Printer (via socket/IPP/LPD)
```

If the printer-specific filter is missing or incorrect:

- The printer receives wrong data
- Output becomes blank or garbage

That's exactly what was happening.

---

## Discovering the official Epson driver

Epson provides official drivers, but only as:

- `.deb` packages (Debian/Ubuntu)
- `.rpm` packages (Fedora/RHEL)

Arch does not use either format. However, a `.deb` file is just an archive. It can be extracted.

I downloaded the official package:

```text
epson-inkjet-printer-201215w_1.0.1-1_amd64.deb
```

Then extracted it:

```bash
ar x epson-inkjet-printer-201215w_1.0.1-1_amd64.deb
tar -xf data.tar.gz
```

Inside, I found:

```text
opt/epson-inkjet-printer-201215w/
 ├── cups/lib/filter/epson_inkjet_printer_filter
 ├── ppds/Epson/Epson-M105_Series-epson-driver.ppd.gz
 ├── lib64/libEpson_201215w.so
```

This contained everything required: the PPD file, the CUPS filter, and the proprietary Epson libraries.

![tree output of the extracted Epson driver showing cups, ppds, lib64 and resource directories](/blog/aur-package/driver-tree.png)

---

## Manual driver integration on Arch

To test it, I manually installed the components.

### Install filter

```bash
sudo cp epson_inkjet_printer_filter /usr/lib/cups/filter/
sudo chmod 755 /usr/lib/cups/filter/epson_inkjet_printer_filter
```

### Install PPD

```bash
gunzip Epson-M105_Series-epson-driver.ppd.gz
sudo cp Epson-M105_Series-epson-driver.ppd /usr/share/ppd/
```

### Install libraries

```bash
sudo cp libEpson_201215w*.so* /usr/lib/
sudo ldconfig
```

Restart CUPS:

```bash
sudo systemctl restart cups
```

Then I added the printer using raw socket:

```text
socket://192.168.1.2:9100
```

Text printing worked immediately:

```bash
echo "Hello Mighty-baseplate here :)" | lp
```

![Terminal showing the lp command accepted with request id EpsonM105-22](/blog/aur-package/lp-success.png)

![The printed page reading 'Hello Mighty-baseplate here :)'](/blog/aur-package/hello-printout.jpeg)

## Debugging blank PDF output

Even after that, PDFs printed blank pages. After checking:

```bash
lpstat -t
```

I noticed two printer queues:

- `socket://192.168.1.2:9100` — correct
- `lpd://192.168.1.2:515/PASSTHRU` — wrong

The LPD passthrough queue was bypassing proper raster processing. I removed it:

```bash
sudo lpadmin -x M105_Series
```

After that, PDFs printed correctly. This reinforced an important lesson: the backend protocol matters. Raw socket (port 9100) worked correctly, while LPD passthrough did not.

---

## Turning the fix into a proper Arch package

Instead of keeping this as a manual hack, I decided to package it properly.

Arch uses `PKGBUILD` scripts to build packages. I created `epson-inkjet-printer-m105` with this core structure:

```bash
pkgname=epson-inkjet-printer-m105
pkgver=1.0.1
pkgrel=1
depends=('cups' 'ghostscript' 'cups-filters')
source=("https://download-center.epson.com/.../epson-inkjet-printer-201215w_${pkgver}-1_amd64.deb")
sha256sums=('...')
```

The build process:

- Downloads official `.deb`
- Extracts driver
- Installs filter to `/usr/lib/cups/filter`
- Installs PPD to `/usr/share/ppd`
- Installs required libraries

To generate metadata:

```bash
makepkg --printsrcinfo > .SRCINFO
```

---

## Publishing to the AUR

To publish the package:

1. Created AUR account
2. Generated SSH key:

```bash
ssh-keygen -t ed25519
```

3. Added public key to AUR profile
4. Initialized Git repository
5. Pushed via SSH:

```bash
git push --set-upstream origin master
```

After resolving source compliance issues, the package was accepted. Now it is live on the AUR.

![The epson-inkjet-printer-m105 package page on the Arch User Repository](/blog/aur-package/aur-page.png)

---

## Final result

> **Update, December 2026:** this package has been merged into [`epson-inkjet-printer-201215w`](https://aur.archlinux.org/packages/epson-inkjet-printer-201215w), which covers the M100, M105 and M200. Install that one instead: `paru -S epson-inkjet-printer-201215w`. The steps below are how it worked when I wrote this.

Now any Arch user with an Epson M105 can install the driver using:

```bash
paru -S epson-inkjet-printer-m105
```

You can view the package here: [epson-inkjet-printer-m105 on AUR](https://aur.archlinux.org/packages/epson-inkjet-printer-m105)

No manual extraction. No library copying. No troubleshooting CUPS internals. Just install and print.

## What I learned

This project taught me:

- How CUPS filter chains work
- The importance of correct printer backends
- How proprietary drivers are structured internally
- Arch packaging standards
- AUR source compliance rules
- SSH-based Git workflows
- Reproducible packaging practices

What started as a simple printer issue became a deep dive into Linux internals and packaging systems.

## Closing thoughts

Open source thrives because users turn their own problems into solutions for others.

This was my first contribution to the Arch ecosystem — and definitely not the last.
