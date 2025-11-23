# Hedef Açıklaması

Kapsamlı, görsel açıdan çekici ve interaktif bir “ders kitabı” web sitesi hazırlanacak. İçerik Türkçe olacak ve ITIL (Incident/Problem/Change), ServiceNow/ITSM, Splunk & Grafana, web uygulama ve ağ sorun giderme, SQL (PostgreSQL, Oracle/PLSQL, MongoDB), dosya transferleri (SFTP/FTP/FTPS), Citrix/VDI, kullanıcı ve erişim yönetimi, uygulama konfigürasyon & deployment, entegrasyon/API (REST/SOAP), temel betikleme (Python/PowerShell/Bash), ETL, MS Dynamics izleme, XML kontrolleri, bulut (AWS/Azure/GCP), Agile ve alan deneyimi (üretim/lojistik/tedarik zinciri) konularını kapsayacak. Site Vercel üzerinde canlıya alınabilir, modern ve premium bir tasarım ile “sürpriz” niteliğinde sunulacak.

## User Review Required

> \[!IMPORTANT]
> Aşağıdaki tasarım ve mimari kararları sizin onayınızı gerektirir:

* Site mimarisi: Statik çok-sayfalı HTML/CSS/JS (Vercel uyumlu) mı, yoksa Next.js tabanlı bir uygulama mı? (Statik site, hız ve basitlik için önerilir.)

* Marka ve tema: Renk paleti (premium koyu tema), tipografi (Google Fonts: Inter veya Outfit), kapak görsel stili (cam efekti/glassmorphism, gradientler).

* Kod örneklerinde sözdizim renklendirmesi: Vanilla çözüm (CSS) mı yoksa `Prism.js` gibi küçük bir kütüphane eklenmesi mi? (Kütüphane eklersek lisans ve boyut onayı gerekir.)

* İsim/Logo: Proje adı (“Nesli Teach” gibi) ve basit bir vektör logo gereksinimi.

## Proposed Changes

***

### Site Mimarisi ve Tasarım Sistemi

* Statik çok-sayfalı site: `index.html`, `styles/index.css`, `scripts/main.js`, içerik sayfaları `chapters/` altında.

* Tasarım sistemi: Koyu tema; HSL tabanlı renk tokenları; spacing/typography ölçekleri; kart/hero/şeritler; mikro animasyonlar (hover/focus/section reveal).

* Bileşenler: Üst gezinme (sticky), yan içerik dizini (chapter TOC), callout bileşenleri (NOTE/TIP/IMPORTANT/WARNING), `CodeBlock` (kopyalama butonu), `Quiz` (çoktan seçmeli), `Exercise` kutuları, `Case Study` bölümleri, `Lab` adım adım yönergeler.

* SEO: Sayfa başlıkları, meta açıklamalar, semantik HTML (section/article/nav/aside), tek `h1` kuralı.

***

### İçerik Modülleri (Her biri ayrı sayfa veya bölüm)

* ITIL – Incident/Problem/Change Management

  * Teori, süreç akışları, roller (Service Desk, Problem Manager), SLA/OLA, P1–P3 önceliklendirme

  * Örnek şablonlar (Incident ticket örneği, RCA raporu), gerçek vaka çalışmaları, egzersizler

* ServiceNow ve ITSM Araçları

  * Ticket lifecycle, assignment rules, CMDB, değişiklik onay akışları (CAB), raporlama ve dashboard örnekleri

  * Pratik: Bir P1 olayı açma, field’ları doldurma; sorgu ve filtre ipuçları

* Splunk & Grafana ile İzleme

  * Log ingestion, sourcetypes, temel SPL sorguları; Grafana datasource ve panelleri

  * Lab: Uygulama hata oranı ve latency panelleri; alarmlar ve thresholdlar

* Tarayıcı Geliştirici Araçları (Chrome/Firefox DevTools)

  * Network, Console, Performance; Lighthouse hızlı denetimler

  * Pratik: Yavaş yükleme ve CORS hatası teşhisi

* Ağ & Latency Sorun Giderme

  * DNS, TLS, TCP handshake, traceroute, ping; tarayıcı ve sistem seviyesinde ölçüm

  * Vaka: VPN üstünden artan RTT analizi ve çözüm yolları

* SQL ve Veritabanları

  * PostgreSQL: JOIN/UNION, window functions, CTE; raporlama sorguları

  * Oracle/PLSQL: Stored procedure, paketler, exception handling

  * MongoDB: Aggregation pipeline, indeksler, performans ipuçları

  * Egzersiz: Rapor talepleri için örnek sorgular; explain analizleri

* Dosya Transferleri (SFTP/FTP/FTPS) ve Entegrasyon

  * Protokol farkları, anahtar yönetimi, zamanlama, hata ayıklama (loglar)

  * Vaka: SFTP bağlantı hatası ve yeniden deneme/backoff stratejileri

* Citrix/VDI Yayınlı Uygulamalar

  * Yayınlama, profil/roaming, yazıcı/USB yönlendirme; erişim sorunları teşhisi

  * Case: Uygulama içi yazı tipleri sorunu ve çözümü

* Kullanıcı Hesap & Erişim Yönetimi

  * Rol bazlı erişim (RBAC), en az ayrıcalık, denetimler; kimlik sağlayıcı entegrasyonları

  * Pratik: Yetki artışı talep süreci ve denetim kanıtları

* Konfigürasyon & Deployment

  * Ortam ayrımları (DEV/UAT/PROD), konfigürasyon yönetimi, güvenli değişkenler

  * CI/CD prensipleri; `blue/green` ve `canary` yaklaşımları

* Köprü Rolü ve İletişim

  * Business ↔ Tech çevirisi, ticket grooming, bekleti yönetimi; RCA ve postmortem yazımı

* 7/24 Destek ve On-Call

  * Nöbet planı, el kitabı, alarm hijyeni, elden teslim (handover)

* Dokümantasyon (Confluence & Notion)

  * Bilgi mimarisi, şablonlar, karar kayıtları; arama ve etiketleme stratejisi

* Entegrasyon & API (REST/SOAP)

  * HTTP verbleri, idempotency, hata kodları; swagger/openapi, wsdl; test ve mock

  * Lab: REST endpoint health ve retry mimarisi

* Temel Betikleme (Python/PowerShell/Bash)

  * Otomasyon senaryoları: log tarama, dosya taşıma, sağlık kontrolleri; güvenlik en iyi uygulamaları

* ETL

  * Kaynak → Dönüşüm → Yükleme; scheduler, veri kalitesi, denetim izleri; örnek pipeline tasarımı

* MS Dynamics’te Monitoring

  * Telemetri/diagnostics seçenekleri, entegrasyon izleme, API limitleri

  * Vaka: Dynamics eklentisi performans düşüşü teşhisi

* XML Kontrolleri

  * Şema/doğrulama (XSD), dönüşüm (XSLT), namespace ve parser hataları

* Bulut (AWS/Azure/GCP)

  * İzleme (CloudWatch/Monitor/Cloud Logging), IAM, ağ/topoloji; maliyet ve ölçeklenebilirlik

* Agile Metodoloji

  * Seremoniler, backlog yönetimi, akış metrikleri; incident/problemin Agile süreçlerle ele alınması

* Alan Deneyimi (Üretim/Lojistik/Tedarik Zinciri)

  * Olay tipleri ve etkileri, üretim hatlarında kesinti senaryoları, tedarik zinciri uygulamalarında entegrasyon sorunları

***

### Görseller ve Diyagramlar

* Her bölüm için süreç akışları (Mermaid diyagramları), mimari blok şemaları, örnek ekran görüntüleri.

* Kapak görseli ve bölüm illüstrasyonları: koyu tema, gradientler, cam efekti.

***

### İnteraktif Öğeler

* Çoktan seçmeli mini testler, her bölüm sonunda egzersiz listeleri.

* Kod bloklarında “kopyala” butonu, basit canlı demo/snippetler.

* Gerçek vaka çalışmaları: Ticket metinleri, log parçaları, SQL açıklamaları.

***

### Dosya Yapısı (Öneri)

* `index.html` (ana sayfa, bölüm kartları)

* `styles/index.css` (tasarım sistemi, komponent stilleri)

* `scripts/main.js` (gezinti, quiz, kopyala butonu, TOC)

* `chapters/` altında konu başlıklarına göre HTML sayfaları: `itil.html`, `servicenow.html`, `splunk-grafana.html`, `devtools.html`, `network.html`, `sql.html`, `file-transfer.html`, `citrix-vdi.html`, `iam.html`, `config-deploy.html`, `bridge.html`, `oncall.html`, `docs.html`, `api.html`, `scripting.html`, `etl.html`, `dynamics-monitoring.html`, `xml.html`, `cloud.html`, `agile.html`, `domain.html`.

## Verification Plan

### Manual Verification

* Lokal önizleme ile tüm sayfaların yüklenmesi, gezinme, TOC, mobil uyumluluk ve koyu tema görsellik kontrolü.

* “Kod kopyala” ve quiz etkileşimleri, linklerin çalışırlığı, görsel yükleri.

* SEO hızlı denetimler: title/meta, tek `h1`, heading hiyerarşisi ve semantik etiketler.

### Deployment Doğrulama

* Vercel deployment kontrolü, sayfa performans ölçümleri, erişilebilirlik (

