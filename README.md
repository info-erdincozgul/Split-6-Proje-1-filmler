# Film Kaydetme Uygulaması
## Proje Hakkında
Bu proje, React Router kütüphanesi kullanılarak geliştirilmiş, kullanıcının film listesini görüntüleyebileceği, film detaylarına gidebileceği ve beğendiği filmleri kaydedebileceği basit bir SPA (Single-Page Application) uygulamasıdır. Uygulama, react-router-dom ile navigasyon yönetimini ve useState ile durum yönetimini pratik bir şekilde sergiler.

## Başlıca Özellikler:
* Ana Sayfa: Uygulama açıldığında, sahte bir veri kaynağından (sahteVeri.js) gelen tüm filmlerin bir listesi görüntülenir.
* Film Detayları Sayfası: Kullanıcı, listedeki bir filme tıkladığında, o filmin detaylarını (title, director, metascore, stars) gösteren ayrı bir sayfaya yönlendirilir. Bu yönlendirme, dinamik URL parametreleri (/filmler/:id) kullanılarak yapılır.
* Film Kaydetme: Film detayları sayfasında bulunan "Kaydet" butonu, filmi üstteki "Kaydedilen Filmler" listesine ekler. Aynı film, listeye birden fazla kez eklenemez.
* Kaydedilen Filmler Listesi: Uygulamanın üst kısmında, kullanıcının kaydettiği filmlerin bir listesi dinamik olarak güncellenir.
* Sayfalar Arası Gezinme: Anasayfa butonu, kaydedilenler listesinden ana sayfaya kolayca dönüş sağlar.
## Proje Yapısı
Proje, kodun farklı sorumluluklarını net bir şekilde ayıran modüler bir dosya ve klasör yapısına sahiptir.
* src/ Klasörü:
    * App.jsx: Uygulamanın ana bileşeni. Ana sayfayı ve film detay sayfasını yöneten Switch ve Route yapısını, film verilerini ve kaydedilen filmlerin state'ini içerir.
    * components/: Yeniden kullanılabilir React bileşenlerini içerir.
        * FilmListesi.jsx: Tüm filmleri listeleyen ana bileşen. Her bir filmi göstermek için FilmDetaylari bileşenini kullanır.
        * FilmDetaylari.jsx: Film listesinde bir filmi temsil eden kart bileşeni. Detay sayfasına yönlendirme için Link bileşenini kullanır. 
        * Film.jsx: Belirli bir filmin detaylarını (useParams ile id alarak) gösteren ve kaydetme işlevselliğini barındıran sayfa bileşeni.
        * KaydedilenlerListesi.jsx: Kaydedilen filmlerin listesini görüntüleyen ve ana sayfaya dönüş butonu içeren bileşen.
    * App.css: Uygulamanın genel stilini belirler.
## Nasıl Çalıştırılır?
Bu projeyi yerel ortamınızda çalıştırmak için Node.js ve npm'in kurulu olması gerekir. Proje, react-router-dom kütüphanesini kullanmaktadır, bu yüzden öncelikle bu paketin yüklenmesi gerekir.
1. Gerekli Paketleri Yükleyin: Proje klasörünüzün terminalinde aşağıdaki komutu çalıştırarak gerekli bağımlılıkları yükleyin:
```
Bash
npm install
```
2. Uygulamayı Başlatın: Bağımlılıklar yüklendikten sonra, uygulamayı geliştirme modunda başlatmak için aşağıdaki komutu kullanın:
```
Bash
npm run dev
```
3. Tarayıcıda Görüntüleyin: Komut çalıştıktan sonra, projeniz genellikle http://localhost:3000 (veya benzer bir port) adresinde otomatik olarak açılır. Açılmazsa, bu adresi tarayıcınızın adres çubuğuna elle yazarak görüntüleyebilirsiniz.
## Kazanımlar
Bu proje, aşağıdaki temel React ve web geliştirme konularında pratik yapmanızı sağlar:
* React Router: SPA'larda sayfa navigasyonunu yönetme, dinamik URL'ler oluşturma ve bu URL'lerden parametre (useParams) alma.
* State Yönetimi (useState): Kaydedilen filmlerin listesi gibi uygulamanın durumunu yönetme ve bu duruma göre arayüzü güncelleme.
* Prop Kullanımı: Veri ve fonksiyonları (KaydedilenlerListesineEkle fonksiyonu gibi) bileşenler arasında aktarma.
* Dinamik Veri İşleme: Bir veri dizisindeki belirli bir elemanı bulma (Array.prototype.find()) ve dinamik olarak listeleme (Array.prototype.map()).
* Koşullu Render Etme: Bir veri yüklenirken kullanıcıya geri bildirimde bulunma (if (!movie) return ...).
* Navigasyon Yönetimi: useHistory hook'u ile programatik olarak sayfa yönlendirmesi yapma.