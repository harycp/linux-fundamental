/* Metadata & Search Index Fase 01: Linux Essentials (LPI v2.0) — Pedagogical Edition */
window.COURSE_DATA = {
  "phaseTitle": "Fase 01: Linux Essentials",
  "phaseSubtitle": "ODP IT Infrastructure • LPI v2.0",
  "sourceNote": "Sumber terverifikasi: Linux Professional Institute — Linux Essentials v2.0 (CC BY-NC-ND 4.0).",
  "home": {
    "id": "index",
    "file": "index.html",
    "code": "Pengantar",
    "title": "Pengantar & Peta Belajar Fase 01",
    "topic": "Pengantar",
    "headings": [
      "Peta Silabus Fase 01",
      "Saran Praktik untuk Developer"
    ],
    "keywords": "pengantar silabus peta belajar fase 01 linux essentials lpi odp bank mandiri"
  },
  "groups": [
    {
      "id": "topic-a",
      "code": "A",
      "title": "A. Sistem Operasi Linux & Open Source",
      "lpiTopic": "Topic 011",
      "chapters": [
        {
          "id": "a1",
          "code": "A.1.",
          "title": "Distribusi Linux & Siklus Rilis",
          "file": "a1-distribusi-linux.html",
          "objective": "011.1",
          "headings": [
            "A.1.1. Mengapa Linux Memisahkan Kernel dan Userspace",
            "A.1.2. Bagaimana Distribusi Linux Mengemas Kernel dan Aplikasi Sesuai Kebutuhan",
            "Keluarga Debian: Stabilitas Komunitas dan Ekosistem DEB",
            "Keluarga Red Hat: Fokus Enterprise dan Ekosistem RPM",
            "Keluarga SUSE: Konfigurasi Terpusat dan Dua Model Rilis",
            "Alpine Linux: Rancangan Minimal untuk Container dan Embedded",
            "A.1.3. Sejauh Mana Android Terhubung dengan Kernel Linux",
            "A.1.4. Memilih Model Siklus Rilis Berdasarkan Kestabilan dan Pembaruan"
          ],
          "keywords": "kernel userspace distribusi distro debian ubuntu rhel almalinux rocky fedora suse opensuse alpine android lts rolling release stable testing unstable alpha beta eol apk apt deb dnf dpkg edge main non-free-firmware rpm x86 zypper"
        },
        {
          "id": "a2",
          "code": "A.2.",
          "title": "Aplikasi Open Source Utama & Manajemen Paket",
          "file": "a2-aplikasi-open-source.html",
          "objective": "011.2",
          "headings": [
            "A.2.1. Bagaimana Package Manager dan Repositori Menangani Instalasi serta Dependensi",
            "Mencari dan Memasang Paket (DEB & RPM)",
            "Menghapus Paket (Package Removal)",
            "A.2.2. Aplikasi Desktop, Perkantoran, dan Multimedia Open Source untuk Kerja Harian",
            "Aplikasi Perkantoran (Office Suite)",
            "Peramban Web dan Klien Surel",
            "Aplikasi Multimedia",
            "A.2.3. Bagaimana Aplikasi Server, Berbagi Berkas, dan Private Cloud Bekerja di Jaringan",
            "HTTP Server dan Database Server",
            "Berbagi Data di Jaringan Lokal: NFS dan Samba",
            "Platform Private Cloud: ownCloud dan Nextcloud",
            "A.2.4. Aplikasi Web Kolaborasi, Keamanan GPG, dan Ekosistem Pengembangan",
            "Aplikasi Web Komunikasi dan Pembelajaran",
            "Keamanan dan Integritas Data: GNU Privacy Guard (GPG)",
            "Editor Kode, Kontrol Versi, dan Platform DevOps",
            "A.2.5. Membedakan Bahasa Terkompilasi, Terinterpretasi, dan Hibrida di Linux"
          ],
          "keywords": "package manager apt apt-get dpkg dnf rpm zypper apk repository libreoffice apache nginx mariadb postgresql samba nfs nextcloud owncloud gpg git python bash rust go java php apt-cache blender cups doc figlet mc png ppt purge remove root sudo wav xls"
        },
        {
          "id": "a3",
          "code": "A.3.",
          "title": "Perangkat Lunak Open Source & Lisensi",
          "file": "a3-lisensi-open-source.html",
          "objective": "011.3",
          "headings": [
            "A.3.1. Mengapa \"Free\" dalam Free Software Bermakna Kebebasan, Bukan Gratis",
            "Dari Free Software Menuju Open Source Software",
            "A.3.2. Bagaimana Lisensi Mengatur Hak Guna pada Produk Digital",
            "A.3.3. Memilih Antara Lisensi Copyleft dan Permissive saat Menggabungkan Kode",
            "Prinsip Copyleft dan Keluarga Lisensi GNU",
            "Open Source Definition dan Lisensi Permissive",
            "A.3.4. Menerapkan Lisensi Creative Commons pada Karya Non-Kode",
            "A.3.5. Mengapa Pilihan Lisensi Menentukan Otonomi dan Kedaulatan Digital"
          ],
          "keywords": "foss floss free software fsf osi copyleft permissive gpl lgpl agpl bsd apache creative commons digital autonomy sovereignty vendor lock-in GIMP GPL-Violations.org"
        },
        {
          "id": "a4",
          "code": "A.4.",
          "title": "Penggunaan Linux di Dunia Nyata",
          "file": "a4-penggunaan-linux.html",
          "objective": "011.4",
          "headings": [
            "A.4.1. Mengapa Sifat Modular Membuat Linux Mampu Berjalan di Berbagai Jenis Komputer",
            "Desktop, Laptop, dan Perangkat Mobile",
            "Komputer Server",
            "Virtual Machines (VM), Cloud Computing, dan Containers",
            "Embedded Systems dan HPC Clusters",
            "A.4.2. Mengelola Sistem Tanpa GUI dengan Editor CLI, Peran Client-Server, dan IaC",
            "Editor Teks Berbasis Command Line: vi/vim dan nano",
            "Peran Client dan Server dalam Jaringan",
            "Configuration Management Tools dan Infrastructure as Code (IaC)",
            "A.4.3. Melindungi Data Saat Dikirim, Disimpan di Disk, dan Dipindahkan Lewat USB",
            "Transport Layer Security (TLS) dan HTTPS",
            "Enkripsi Disk: Stacked vs Block Device Encryption",
            "Penanganan Aman Perangkat USB",
            "A.4.4. Mengamankan Kredensial dengan Kata Sandi Kuat, Password Manager, MFA, dan Passkeys",
            "Kata Sandi Kuat, Bahaya Daur Ulang, dan Password Manager",
            "Multi-Factor Authentication (MFA) dan Passkeys"
          ],
          "keywords": "server desktop gnome kde xfce cloud vm kvm xen container embedded hpc nano vim client configuration management iac enkripsi tls luks mfa passkeys /dev 123456 654321 Backup Compression haveibeenpwned.com IwbhiIha1000flM MFA qwerty vi"
        }
      ]
    },
    {
      "id": "topic-b",
      "code": "B",
      "title": "B. Dasar Command Line",
      "lpiTopic": "Topic 012",
      "chapters": [
        {
          "id": "b1",
          "code": "B.1.",
          "title": "Penggunaan Command Line, Quoting & Variabel",
          "file": "b1-penggunaan-command-line.html",
          "objective": "012.1",
          "headings": [
            "B.1.1. Bagaimana Shell dan Prompt Menjembatani Pengguna dengan Sistem Operasi",
            "B.1.2. Mengapa Perintah Terminal Mengikuti Pola Command, Opsi, dan Argumen",
            "Menggabungkan Beberapa Opsi Sekaligus",
            "B.1.3. Bagaimana Shell Membedakan Perintah Internal dan Eksternal melalui PATH",
            "Lokasi Standar Direktori File Eksekutabel",
            "Memeriksa Asal Perintah dengan type",
            "B.1.4. Mengapa Tanda Kutip Ganda, Tunggal, dan Backslash Menghasilkan Output Berbeda",
            "1. Kutip Ganda (\"...\")",
            "2. Kutip Tunggal ('...')",
            "3. Karakter Escape (\\)",
            "B.1.5. Bagaimana Variabel Lokal, Environment Variable, dan PATH Mengatur Sesi Shell",
            "Membuat, Membaca, dan Menghapus Variabel Lokal",
            "Mengekspor Environment Variables",
            "Mengelola Variabel Lingkungan PATH",
            "B.1.6. Bagaimana Perintah history Mempercepat Pengulangan Perintah di Terminal"
          ],
          "keywords": "cli bash shell prompt command options arguments builtin external type quoting single double backslash variabel set env unset export PATH history -- /bin /etc /home /home/carol /sbin /usr/bin /usr/bin/ls /usr/bin/mkdir /usr/local/bin /usr/local/sbin /usr/sbin ~/.bash_history -a -al --all awk Bash carol cat cd cp csh curl current_directory dave desc echo exit file file.txt fsck gcc greeting grep hello --help hostname ip ksh -l -c /home/carol/bin ORDER USER ls"
        },
        {
          "id": "b2",
          "code": "B.2.",
          "title": "Dokumentasi, Man Pages & Informasi Bantuan",
          "file": "b2-dokumentasi-man-pages.html",
          "objective": "012.2",
          "headings": [
            "B.2.1. Kapan Menggunakan Opsi --help dan Kapan Menggunakan Perintah help",
            "Bantuan Cepat Perintah Eksternal dengan --help",
            "Bantuan Perintah Internal (Built-in) dengan help",
            "B.2.2. Bagaimana Membaca, Menavigasi, dan Mencari Informasi di Dalam Man Page",
            "Navigasi dan Pencarian dengan Pager less",
            "Bagian Standar di Dalam Man Page",
            "B.2.3. Mengapa Man Page Dibagi ke dalam Sembilan Kategori dan Bagaimana whatis Membantu",
            "B.2.4. Kapan Direktori /usr/share/doc/ Lebih Berguna daripada Man Page"
          ],
          "keywords": "help --help man pages sections less whatis usr share doc zcat zless dokumentasi manual .gz /dev /dev/null /etc/passwd /etc/ssh/sshd_config /keyword /linux /sort /usr/share/doc/ ARGUMENTS AUTHORS BUGS cat cd CHANGELOG chmod COPYING COPYRIGHT cp cut DESCRIPTION DIAGNOSTICS echo EXAMPLES examples FILES find grep -h head INSTALL LICENSE ls mkdir more mv NAME NEWS NEWS.gz OPTIONS passwd -R /reverse /shell /usr/share/doc/bash/NEWS.gz README SYNOPSIS Space Usage expire"
        },
        {
          "id": "b3",
          "code": "B.3.",
          "title": "File, Direktori & Path",
          "file": "b3-file-direktori-path.html",
          "objective": "012.3",
          "headings": [
            "B.3.1. Bagaimana File, Direktori, dan Aturan Penamaan Menyusun Filesystem Linux",
            "Aturan Penamaan File dan Direktori",
            "B.3.2. Bagaimana Mengetahui Lokasi Aktif dan Berpindah Direktori dengan pwd, ls, dan cd",
            "Mengetahui Lokasi Aktif dengan pwd",
            "Melihat Isi Direktori dengan ls",
            "Berpindah Direktori dengan cd",
            "B.3.3. Bagaimana Memilih Absolute Path, Relative Path, serta Simbol Titik (. dan ..)",
            "Mempersingkat Navigasi dengan Simbol . dan ..",
            "B.3.4. Mengapa Direktori Root (/), /home, dan Simbol Tilde (~) Menjadi Jangkar Navigasi",
            "Simbol ~ dan Kepulangan Cepat ke Home Directory",
            "B.3.5. Bagaimana Opsi ls Mengungkap File Tersembunyi, Metadata, dan Daftar Rekursif",
            "Menampilkan File Tersembunyi dengan ls -a",
            "Membaca Metadata Lengkap dengan ls -l",
            "Opsi Tambahan ls untuk Pengurutan dan Inspeksi",
            "Memahami Rekursi (Recursion) di Bash",
            "B.3.6. Bagaimana Perintah find Menelusuri File Secara Rekursif Berdasarkan Nama"
          ],
          "keywords": "pwd cd ls tree absolute relative path root home tilde hidden dotfiles -la -lh -R rekursif find -name -iname .. ../Reports ./report2026.txt .conf .jpg .txt /bin /etc /etc/ /etc/default/ /etc/systemd /etc/systemd/system/ /etc/systemd/user /etc/udev/rules.d /home /home/lara /home/michael /home/user /home/user/ /home/user/Documents /home/user/Documents/ /home/user/Documents/Reports /home/user/Downloads /var /var/log 3606 4.0K -a -c China/ -d docs Documents -F -h hostname -l lara -lt michael -S -X -r -rS -rw-r--r-- -t -u ../.. .bash_history .bashrc /home/etc /home/michael/Documents /home/michael/Music"
        },
        {
          "id": "b4",
          "code": "B.4.",
          "title": "Manajemen File, Direktori & Globbing",
          "file": "b4-manajemen-file-direktori.html",
          "objective": "012.4",
          "headings": [
            "B.4.1. Mengapa Sifat Case Sensitive Menentukan Keberhasilan Akses File dan Direktori",
            "B.4.2. Bagaimana Membuat Direktori Bertingkat dengan mkdir -p dan File dengan touch atau >",
            "Membuat Banyak Direktori dan Opsi -p",
            "Membuat File dengan touch dan Pengalihan Output >",
            "B.4.3. Bagaimana Perintah mv Mengganti Nama dan Memindahkan tanpa Menimpa Data Secara Tidak Sengaja",
            "Mengganti Nama File dan Pencegah Penimpaan (-i)",
            "Memindahkan File dan Mengganti Nama Direktori",
            "B.4.4. Kapan Menggunakan rmdir dan Kapan Menggunakan rm -r untuk Menghapus Data",
            "B.4.5. Bagaimana Perilaku cp Berubah saat Menyalin File Tunggal, Banyak File, dan Direktori",
            "Menyalin Direktori dengan Opsi -r",
            "Opsi Pengaman dan Pelaporan: -i dan -v",
            "B.4.6. Bagaimana Shell Mengekspansi Pola Globbing Sebelum Menjalankan Perintah",
            "Wildcard Bintang (*) dan Bukti Ekspansi oleh Shell",
            "Wildcard Tanda Tanya (?)",
            "Kurung Siku ([]), Rentang, Negasi, dan Character Classes",
            "Memadukan Globbing dengan Perintah Manajemen File"
          ],
          "keywords": "case sensitivity mkdir -p touch mv rename rm -r -i rmdir cp -rv globbing wildcard asterisk tanda tanya bracket posix character classes .. /ETC /etc /ETC/ /etc/ /tmp /tmp/infiles /tmp/infiles/text /tmp/infiles/text/today /tmp/outfiles /tmp/outfiles/text /tmp/outfiles/text/today 0123456789 0123456789abcdefABCDEF 2007 201 201A alnum A-Z a-z backup/ brackets copying copying/files creating deleting deleting/files dir1 dir3 directories directories/files echo emma etc ETC file file11 file1a file2 file22 file3 file4 file5 files --no-clobber --parents -iv -n -t -u -v 0-9 Laporan.txt POSIX.1-2017 Wednesday arsip_lama backup dir2 directories/files/hostname"
        }
      ]
    },
    {
      "id": "topic-c",
      "code": "C",
      "title": "C. Pemrosesan Data & Shell Scripting",
      "lpiTopic": "Topic 013",
      "chapters": [
        {
          "id": "c1",
          "code": "C.1.",
          "title": "Arsip & Kompresi File",
          "file": "c1-arsip-kompresi-file.html",
          "objective": "013.1",
          "headings": [
            "C.1.1. Mengapa Kompresi dan Pengarsipan Dipisahkan di Linux?",
            "Dua Kategori Kompresi: Lossless dan Lossy",
            "Perbedaan Pengarsipan dan Kompresi di Linux",
            "C.1.2. Bagaimana gzip, bzip2, dan xz Mengompresi dan Mendekompresi Berkas?",
            "Membandingkan Hasil Kompresi gzip, bzip2, dan xz",
            "Mendekompresi Berkas dan Mengatur Level Kompresi (-1 hingga -9)",
            "C.1.3. Bagaimana tar Mengemas, Memeriksa, dan Mengekstrak Arsip Berkas?",
            "Membuat, Memeriksa Isi, dan Mengekstrak Tarball",
            "Ekstraksi Selektif dan Perilaku Jalur Relatif",
            "Kompresi Langsung (-z, -j, -J) dan Pembaruan Arsip (-u)",
            "C.1.4. Kapan Menggunakan zip dan unzip untuk Berkas Lintas Platform?"
          ],
          "keywords": "kompresi lossless lossy gzip gunzip zcat bzip2 bunzip2 bzcat xz unxz xzcat tar -cf -xf -tf -czf -cjf -cJf zip unzip .bz2 .gz .tar .tar.bz2 .tar.gz .tar.xz .tgz .xz .zip /dev/null /etc /etc/hosts 013.1.tar -1 -9 archive.tar archive.tar.xz archive.tgz archiving/013.1.tar bigfile bz bzgrep bzless -c cat compression -d diff dir -f file.tar file.tar.bz2 file.xz file.zip find grep -j -J -k less --wildcards -P -r -t -tJf -u -v -x -z ____ a.tar arsip.tar arsip.tar.gz b.tar bigfile2.bz2 cadangan.tar.xz catatan.txt"
        },
        {
          "id": "c2",
          "code": "C.2.",
          "title": "I/O Redirection, Pipe & Pengolahan Teks",
          "file": "c2-redirection-pengolahan-teks.html",
          "objective": "013.2",
          "headings": [
            "C.2.1. Bagaimana Saluran stdin, stdout, dan stderr Mengalirkan Data?",
            "C.2.2. Mengendalikan Aliran Berkas dengan Operator I/O Redirection",
            "Mengalihkan Standard Output (> dan >>) bersama sort dan uniq",
            "Mengalihkan Standard Error (2>, 2>>) dan Pengalihan Bersamaan",
            "Mengalihkan Standard Input (<) dan Perintah tr",
            "C.2.3. Merangkai Perintah dengan Pipe (|) dan Filter Pengolah Teks",
            "Menyambung Perintah dengan Pipe dan Membaca Hasil memakai less",
            "Memotong Bagian Baris dan Menghitung Kata (head, tail, wc)",
            "Mengekstrak Posisi Karakter dan Kolom Data dengan cut",
            "C.2.4. Menemukan Pola Teks secara Presisi dengan Regular Expressions dan grep -E",
            "Metakarakter Regex dan Opsi Utama grep",
            "Membedakan String Literal, Kelas Karakter, dan Quantifiers (*, ?)"
          ],
          "keywords": "stdin stdout stderr redirection > >> < 2> 2>&1 /dev/null pipe | less head tail wc cut sort uniq tr grep regex regular expression bre ere .conf /etc /etc/passwd /nonexistent /usr/share /usr/share/hunspell/en_US.dic ~/linux_essentials-013.2 -3 Aaabbb1 ab abxxxab2 alien2 ati bash blob3 -c cat Class1 contents.txt -d dig -E echo error.txt -f field1.txt field2.txt find find-error -i jobs.txt kay -l ls moon names noone2 org output.txt -r -N -v -w /tidakada 1-5 Anna Frank ____ hasil.txt sawgtfixk"
        },
        {
          "id": "c3",
          "code": "C.3.",
          "title": "Dasar Shell Scripting — Bagian 1",
          "file": "c3-shell-scripting-dasar-1.html",
          "objective": "013.3 (Lesson 1)",
          "headings": [
            "C.3.1. Bagaimana Berkas Teks Berubah Menjadi Skrip Bash yang Dapat Dieksekusi?",
            "Mengatasi Galat PATH dan Memberi Izin Eksekusi (chmod +x)",
            "Menentukan Interpreter dengan Shebang (#!) dan Komentar (#)",
            "C.3.2. Mengapa Variabel Bash Memerlukan Aturan Substitusi dan Tanda Kutip Khusus?",
            "Aturan Penamaan Variabel dan Pembatas Kurung Kurawal ${...}",
            "Perbedaan Tanda Kutip Ganda (\"...\") dan Tanda Kutip Tunggal ('...')",
            "C.3.3. Mengambil Masukan Interaktif Pengguna dengan Perintah read",
            "C.3.4. Mengirim Data Saat Eksekusi melalui Argumen Posisional ($0, $1–$9, dan $#)",
            "Menghitung Jumlah Argumen ($#) dan Membaca Nama Skrip ($0)",
            "C.3.5. Mengambil Keputusan dengan Percabangan if, else, dan fi",
            "Perbandingan Numerik di Dalam Kurung Siku [ ]",
            "Perbandingan String dan Penulisan Satu Baris dengan Titik Koma"
          ],
          "keywords": "bash script shebang #!/bin/bash chmod +x variabel quoting read input REPLY argumen posisional $# kondisi if else fi -eq -ne -gt -lt -f ./ .bash .py .sh /bin /bin/bash /usr/bin age.sh answer.sh data.txt echo for -ge hello.sh hometown integer_script.sh -le myscript.sh name_file new_script new_script.sh no -p PATH reverse.sh rm script_name Smith string_script.sh testfile then touch type username USERNAME ./hello.sh ./nama_skrip ./skrip.sh 100 50 Carol Dave ____ alice_log carol cek.sh cek_peran.sh satu"
        },
        {
          "id": "c4",
          "code": "C.4.",
          "title": "Dasar Shell Scripting — Bagian 2 (Exit Code & Loop)",
          "file": "c4-shell-scripting-dasar-2.html",
          "objective": "013.3 (Lesson 2)",
          "headings": [
            "C.4.1. Mengapa Skrip Perlu Memeriksa dan Mengembalikan Kode Keluar ($? dan exit)?",
            "Menetapkan Kode Keluar Sendiri dengan Perintah exit",
            "C.4.2. Menampung Banyak Argumen Secara Dinamis dengan $@",
            "C.4.3. Mengotomatisasi Tugas Berulang dengan Perulangan for dan Uji Berkas -f",
            "Membangun Skrip Cadangan (backup.sh) dengan \"$@\" dan Uji Berkas -f",
            "C.4.4. Memproses Kumpulan Berkas Secara Otomatis dengan Ekspresi Glob"
          ],
          "keywords": "exit code True 0 1 argumen jamak $@ for loop perulangan iterasi glob expression backup.sh ./script1.sh .odt .txt 10 Alice array.sh backup backup/ Bob cake Carol cat commands cp Dave echo emma.odt -f file file1.txt fileA.txt friendly2.sh grep Henry if list listing.sh missing.txt mydir mydir/ name new_script.sh range.sh report.doc script1.sh script2.sh script3.sh text.txt text.txt.bak variable ./friendly2.sh /dev/null ____ carol.odt dave.odt do done else file.txt file123.txt file2.txt ls"
        }
      ]
    },
    {
      "id": "topic-d",
      "code": "D",
      "title": "D. Dasar Administrasi Sistem Linux",
      "lpiTopic": "Topic 014",
      "chapters": [
        {
          "id": "d1",
          "code": "D.1.",
          "title": "Instalasi & Provisioning Linux",
          "file": "d1-instalasi-provisioning-linux.html",
          "objective": "014.1",
          "headings": [
            "D.1.1. Mengapa Windows, macOS, dan Linux Berbeda dalam Lisensi, Perangkat Keras, dan Paket",
            "Model Lisensi dan Pengembangan",
            "Fleksibilitas Sistem dan Dukungan Perangkat Keras",
            "Instalasi Perangkat Lunak dan Manajemen Paket",
            "Keamanan, Stabilitas, Virtualisasi, dan Container",
            "D.1.2. Bagaimana Memilih Distribusi Linux Berdasarkan Kebutuhan Stabilitas dan Pembaruan",
            "D.1.3. Cara Memasang dan Menjalankan Linux: ISO, OS Image, Dual Boot, dan WSL",
            "Media Instalasi, Berkas ISO, dan Live Environment",
            "Operating System Image Siap Pakai",
            "Menjalankan Dua Sistem Operasi dengan Dual Boot",
            "Windows Subsystem for Linux (WSL)",
            "D.1.4. Mengapa Cloud Instance Mempercepat Penyediaan Server Linux"
          ],
          "keywords": "windows macos linux darwin perbandingan memilih distro uname os-release instalasi iso live usb dual boot grub wsl cloud instance key pair .deb .dmg .exe .msi .pkg .rpm /etc/os-release apk Applications apt ARM ARM64 dd dnf PowerPC RISC-V x86 x86_64 zypper Linux"
        },
        {
          "id": "d2",
          "code": "D.2.",
          "title": "Perangkat Keras & Akses Device",
          "file": "d2-hardware-akses-perangkat.html",
          "objective": "014.2",
          "headings": [
            "D.2.1. Bagaimana Komponen Inti Komputer Menyediakan Daya, Inisialisasi, Memori, dan Komputasi",
            "Power Supply dan Sistem Pendinginan",
            "Motherboard dan Firmware (BIOS, EFI, UEFI)",
            "Memori Sistem (RAM) dan Swap Space",
            "Prosesor, Arsitektur CPU, dan Faktor Kinerja",
            "D.2.2. Mengapa Penyimpanan Blok Harus Diformat dan Dibagi Menjadi Partisi",
            "Membandingkan HDD, SSD SATA, dan SSD NVMe",
            "Partisi, Direktori /boot, dan LVM",
            "D.2.3. Bagaimana Periferal dan Kartu Jaringan Menghubungkan Linux ke Dunia Luar",
            "Periferal, Slot Ekspansi, dan System on a Chip (SoC)",
            "Network Interface Cards (Ethernet dan WiFi)",
            "D.2.4. Bagaimana Driver, /dev/, Modul Kernel, dan /sys/ Menjembatani Perangkat Keras",
            "Berkas Perangkat di /dev/ dan Konvensi Penamaannya",
            "Berkas Perangkat Khusus (/dev/null, /dev/zero, /dev/urandom)",
            "Modul Kernel (Kernel Modules)",
            "Virtual Filesystem /sys/ (sysfs)"
          ],
          "keywords": "psu motherboard bios uefi ram swap free lscpu proc cpuinfo storage hdd ssd nvme lsblk partisi lvm lspci lsusb nic driver /dev kernel module lsmod modprobe /sys sysfs /boot /boot/ /dev/ /dev/mmcblk0 /dev/mmcblk0p1 /dev/null /dev/nvme0n1 /dev/nvme0n1p1 /dev/sda /dev/sda3 /dev/urandom /dev/zero /home/carol/stuff.txt /proc/cpuinfo /sys/ /sys/block/ /sys/class/ /sys/devices/ /sys/module/ 0x00 AMD AMD64 ARM available buff/cache en enp1s0 i386 L1 L2 L3 L4 lo ls Mem: mmcblk0 mmcblk0p1 mmcblk0p2 /dev/nvme0n1p2 /dev/nvme0n1p4 /dev/sdb1 /dev/sdb2 179 Swap: dd disk.img"
        },
        {
          "id": "d3",
          "code": "D.3.",
          "title": "Proses, Layanan systemd & Log Sistem",
          "file": "d3-proses-layanan-log.html",
          "objective": "014.3",
          "headings": [
            "D.3.1. Di Mana Linux Menyimpan Program Eksekutabel dan Berkas Konfigurasi",
            "Lokasi Penyimpanan Berkas Biner (Executable)",
            "Berkas Konfigurasi Sistem di /etc/",
            "Berkas Konfigurasi Pengguna di HOME (Dotfiles)",
            "D.3.2. Bagaimana Memantau Proses Berjalan dan Memori melalui top, ps, free, dan /proc/",
            "Memantau Proses Secara Dinamis dengan top",
            "Mengambil Cuplikan Statis Proses dengan ps",
            "Memeriksa Ringkasan Memori dengan free",
            "Menjelajahi Informasi Proses di /proc/",
            "D.3.3. Bagaimana systemd dan systemctl Mengelola Siklus Hidup Layanan Sistem",
            "D.3.4. Bagaimana Melacak Kejadian Sistem melalui /var/log/, dmesg, dan journalctl",
            "Berkas Log Teks di /var/log/",
            "Kernel Ring Buffer dan Perintah dmesg",
            "Systemd Journal: systemd-journald dan journalctl"
          ],
          "keywords": "/etc konfigurasi biner /bin /sbin /opt proses pid ppid ps top free /proc systemd systemctl start stop status /var/log syslog auth.log dmesg journalctl .bash_history .bash_logout .bashrc .conf .d .emacs.d .gitconfig .profile .ssh /boot /etc/ /proc/ /proc/1/cmdline /proc/887 /sbin/init /usr /usr/bin /usr/bin/cut /usr/bin/free /usr/bin/ps /usr/bin/systemctl /usr/bin/top /usr/local/bin /usr/local/etc /usr/local/sbin /usr/sbin /usr/sbin/useradd /var/log/ /var/log/auth.log /var/log/dmesg /var/log/kern.log /var/log/messages /var/log/syslog 1.4Gi 2.0Gi 350Mi -a adduser --boot --dmesg -b -f -k /proc/734 444 734 CMD"
        },
        {
          "id": "d4",
          "code": "D.4.",
          "title": "Konfigurasi & Diagnostik Jaringan",
          "file": "d4-konfigurasi-jaringan.html",
          "objective": "014.4",
          "headings": [
            "D.4.1. Bagaimana Empat Lapisan IP Suite dan Packet Switching Mengirim Data di Jaringan Lokal",
            "Empat Lapisan Internet Protocol Suite dan Packet Switching",
            "Alamat Link Layer (MAC Address) dan ip link show",
            "D.4.2. Bagaimana Pengalamatan, Subnetting, NAT, dan Routing Bekerja pada IPv4",
            "Alamat IPv4, Subnet Mask, dan Notasi CIDR",
            "Alamat IPv4 Privat, NAT, dan Masquerading",
            "Konfigurasi IPv4 (DHCP vs Manual) dan Uji Koneksi dengan ping",
            "IPv4 Routing dan Default Gateway",
            "D.4.3. Bagaimana IPv6 Memperluas Ruang Alamat, Konfigurasi Otomatis, dan Routing",
            "Penulisan Alamat IPv6 dan Aturan Penyingkatan",
            "Routing Prefix (64 Bit Awal) dan Interface Identifier (64 Bit Akhir)",
            "Konfigurasi IPv6 (SLAAC, DHCPv6, Manual) dan Pengujian",
            "Melihat Tabel Routing IPv6 dengan ip -6 route show",
            "D.4.4. Bagaimana Linux Menerjemahkan Nama Domain melalui /etc/hosts, DNS, dan resolvectl",
            "Berkas /etc/resolv.conf, /etc/nsswitch.conf, dan /etc/hosts",
            "Kueri DNS dengan host dan Jenis Record DNS",
            "Memeriksa DNS Modern dengan resolvectl",
            "D.4.5. Bagaimana Socket, Port, dan Perintah ss Memetakan Komunikasi Antaraplikasi"
          ],
          "keywords": "mac address ethernet ip link addr route ipv4 subnet cidr nat dhcp gateway ping ipv6 slaac dns /etc/hosts /etc/resolv.conf nsswitch host resolvectl socket port ss /48 /56 /etc/nsswitch.conf :: 00:00:00:00:00:00 00:0c:29:33:3b:25 10.0.0.0/8 10.100.49.162 120.56.78.35 127.0.0.1 172.16.0.0/12 172.16.57.47 192.168.0.0 192.168.0.0/16 192.168.0.1 192.168.0.1/24 192.168.0.15 192.168.0.255 192.168.10.1 192.168.10.10/24 200.120.42.6 2001:db8:0:abcd::1 2001:db8:0:abcd::7334/64 22 24 255 255.255.255.0 -4 443 53 -6 80 AAAA -c CNAME dev ens33 example.com fc fd fe80 fe80::... fe80::/64 -I -l -n -p -s -t -u 192.168.0.5/24 2001:db8:0:0:1:0:0:a 2001:db8:0:0:1::a 2001:db8:0:abcd:0:0:0:7334 2001:db8:0:abcd::7334 2001:db8::1:0:0:a 2001:db8::1::a"
        }
      ]
    },
    {
      "id": "topic-e",
      "code": "E",
      "title": "E. Keamanan & Hak Akses Filesystem",
      "lpiTopic": "Topic 015",
      "chapters": [
        {
          "id": "e1",
          "code": "E.1.",
          "title": "Remote Login, Transfer File & Eskalasi Hak Akses",
          "file": "e1-remote-login-ssh-sudo.html",
          "objective": "015.1",
          "headings": [
            "E.1.1. Mengapa Linux Memisahkan Identitas lewat UID, GID, dan Empat Jenis Akun",
            "Empat Kategori Akun di Sistem Linux",
            "E.1.2. Mengapa sudo Lebih Aman daripada su untuk Eskalasi Hak Akses",
            "Berpindah Akun Penuh dengan su",
            "Menjalankan Satu Perintah Terotorisasi dengan sudo",
            "E.1.3. Bagaimana ssh dan scp Mengamankan Akses dan Transfer Berkas Jarak Jauh",
            "Menyalin Berkas dan Direktori Secara Aman dengan scp",
            "E.1.4. Bagaimana Autentikasi Kunci SSH Bekerja Tanpa Mengirim Kata Sandi",
            "Langkah 1: Membuat Pasangan Kunci dengan ssh-keygen",
            "Langkah 2: Memasang Public Key dengan ssh-copy-id",
            "Langkah 3: Menggunakan dan Menjaga Keamanan Kunci SSH"
          ],
          "keywords": "root regular system service account uid gid su sudo sudoers visudo least privilege ssh ssh-keygen ed25519 rsa public private key ssh-copy-id authorized_keys scp /bin/bash /etc/sudoers /etc/sudoers.d /etc/sudoers.d/ /home /home/carol /home/carol/projects /home/carol/prospects.txt /root /usr/sbin/nologin /usr/share/httpd /var/www/html/ ~/.ssh ~/.ssh/authorized_keys ~/.ssh/id_ed25519 ~/.ssh/id_ed25519.pub 10.0.0.2 100 1000 192.168.0.10 48 500 65535 alice carol csh destination Documents emma -i ksh --login nano -p -r server.example.net source -t ./ /home/carol/laporan.txt /home/emma/ /var/log 22 2222 ___ arsip/ cat directory/ users zsh"
        },
        {
          "id": "e2",
          "code": "E.2.",
          "title": "Manajemen User & Group",
          "file": "e2-manajemen-user-group.html",
          "objective": "015.2",
          "headings": [
            "E.2.1. Bagaimana Empat Berkas di /etc/ Memisahkan Data Publik dan Rahasia Akun",
            "Anatomi Berkas /etc/passwd (7 Kolom)",
            "Anatomi Berkas /etc/group serta Primary vs Secondary Group",
            "Anatomi Berkas /etc/shadow (9 Kolom) dan /etc/gshadow (4 Kolom)",
            "E.2.2. Bagaimana useradd, /etc/skel, dan groupadd Membangun Akun serta Grup Baru",
            "Opsi Penting pada useradd",
            "Direktori Kerangka (/etc/skel), /etc/login.defs, dan groupadd",
            "E.2.3. Bagaimana passwd Mengatur Masa Berlaku dan Penguncian Kata Sandi",
            "E.2.4. Bagaimana last, wtmpdb, who, dan w Memantau Sesi dan Riwayat Login",
            "Menelusuri Riwayat Login dengan last, wtmpdb, dan lastb",
            "Memantau Sesi yang Sedang Aktif dengan who dan w"
          ],
          "keywords": "/etc/passwd /etc/shadow /etc/group /etc/gshadow useradd id /etc/login.defs /etc/skel groupadd passwd last lastb wtmpdb who w /bin/bash /bin/tcsh /etc/ /etc/skel/ /home/dave /home/emma/ /home/frank /var/log/wtmp 04:28 1001 1002 1005 1015 1019 1020 1021 1022 1035 1051 18029 5.0.17-300.fc30 60 99999 -A -c carol christian CREATE_HOME -d daemon dave db_admin developer developers docker -e emma -f frank -G -M -S -g -l -m -s -u README.txt USERGROUPS_ENAB ___ budi"
        },
        {
          "id": "e3",
          "code": "E.3.",
          "title": "Hak Akses & Kepemilikan Filesystem",
          "file": "e3-hak-akses-kepemilikan-file.html",
          "objective": "015.3",
          "headings": [
            "E.3.1. Bagaimana ls Menampilkan Metadata, Ukuran, Direktori, dan Berkas Tersembunyi",
            "Membaca Satuan Ukuran (-h dan --si), Atribut Direktori (-d), dan Berkas Tersembunyi (-a / -A)",
            "E.3.2. Mengapa Karakter Pertama ls -l Membedakan Enam Tipe Berkas Linux",
            "E.3.3. Bagaimana Linux Mengevaluasi Hak Akses Owner, Group, dan Others",
            "Perbedaan Makna r, w, dan x pada Berkas vs Direktori",
            "E.3.4. Bagaimana Mengubah Hak Akses dengan chmod Mode Simbolik dan Mode Oktal",
            "Mode Simbolik (Symbolic Mode)",
            "Mode Numerik / Oktal (Numeric Mode)",
            "E.3.5. Bagaimana Mengalihkan Kepemilikan Berkas dengan chown dan chgrp"
          ],
          "keywords": "ls -l -ld -la filetype rwx read write execute chmod simbolik oktal numerik 644 755 660 640 chown chgrp usermod ownership --- ---------- .. ./Special/hello.sh /dev/sda /dev/tty /dev/ttyS0 /tmp 004 044 1001 32 44 600 754 -A -a backup.sh bigfile carol cd -d dave dd developers Documents/ drwxr-xr-x d--xr-xr-x -h hello.sh project.txt r-- -R root root:root rw- rw-r----- -rw-r--r-- ----rw-rw- --si --x -r--rwxrwx -rw-r----- -rw-rw---- -rwxr-x--- -rwxr-xr-- -rwxr-xr-x -rwxrwxrwx -w- -wx Special/ ___ catatan.txt deploy.sh file.txt"
        },
        {
          "id": "e4",
          "code": "E.4.",
          "title": "Direktori Khusus, File Sementara & Link",
          "file": "e4-direktori-file-khusus.html",
          "objective": "015.4",
          "headings": [
            "E.4.1. Mengapa FHS 3.0 Memisahkan Tiga Direktori untuk Berkas Sementara",
            "E.4.2. Bagaimana Sticky Bit Melindungi Berkas Pengguna di Direktori Bersama",
            "E.4.3. Bagaimana Inode Menjelaskan Cara Kerja Hard Link",
            "Membuat dan Memeriksa Hard Link dengan ln dan ls -i",
            "E.4.4. Bagaimana Symbolic Link Bekerja, Termasuk Jebakan Path Relatif dan ln -rs",
            "Hak Akses Efektif pada Symbolic Link",
            "Jebakan Path Relatif, Solusi ln -rs, dan Keamanan Path Absolut",
            "E.4.5. Kapan Perilaku Hard Link Berbeda Drastis dari Symbolic Link"
          ],
          "keywords": "/tmp /var/tmp /run tmpfs fhs sticky bit chmod +t 1755 inode hard link symbolic symlink ln -s -rs ls -i pwd -P ../settings.conf .pid /home/carol/Documents /media/youruser/FlashA /run/ /tmp/ /var/run /var/run/ /var/tmp/ ~/Documents/ ~/Somedir/ 3854 anotherhardlink bar.pdf broken_link.conf cat cd clients.txt document.txt foo.pdf hard.txt hardlink lrwxrwxrwx mv original.txt partners.txt project/config/ -r rm root rw-r--r-- rwxrwxrwx Sample_Directory/target.txt settings.conf soft.txt ../data.conf /home/carol/dokumen.txt 755 Another_Directory Another_Directory/hardlink app/ app/data.conf app/sub/ app/sub/link.conf mydocs mydocs_link project/ project/settings.conf"
        }
      ]
    }
  ]
};
