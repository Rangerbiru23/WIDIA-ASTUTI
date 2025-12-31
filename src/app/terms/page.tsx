'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, FileText, CheckCircle, AlertCircle, Users, Target } from 'lucide-react'
import Link from 'next/link'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">WIDYA ASTUTI</h1>
                <p className="text-xs text-gray-600">Terms & Conditions</p>
              </div>
            </div>
            <Link href="/">
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Kembali
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Syarat & Ketentuan <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">WIDYA ASTUTI</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Syarat dan ketentuan penggunaan layanan pendidikan dan Meta Ads yang disediakan oleh WIDYA ASTUTI.
            </p>
          </div>

          {/* Key Principles */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Komitmen Mutu</h3>
                <p className="text-sm text-gray-600">
                  Kami berkomitmen menyediakan layanan pendidikan berkualitas tinggi
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Kerjasama</h3>
                <p className="text-sm text-gray-600">
                  Membangun partnership yang saling menguntungkan untuk kemajuan pendidikan
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Hasil Terukur</h3>
                <p className="text-sm text-gray-600">
                  Fokus pada pencapaian tujuan pendidikan yang dapat diukur
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Terms Content */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2 text-blue-600" />
                Syarat & Ketentuan Lengkap
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Penerimaan Syarat & Ketentuan</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Dengan mengakses dan menggunakan layanan yang disediakan oleh <strong>WIDYA ASTUTI</strong>, 
                    Anda setuju untuk terikat oleh syarat dan ketentuan ini. Jika Anda tidak setuju dengan 
                    bagian mana pun dari syarat ini, Anda tidak boleh menggunakan layanan kami.
                  </p>
                  <p>
                    Syarat dan ketentuan ini berlaku untuk semua pengguna layanan kami, termasuk namun tidak 
                    terbatas pada: siswa, guru, institusi pendidikan, dan partner bisnis.
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Definisi</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    <strong>"Layanan"</strong> merujuk pada semua layanan pendidikan dan Meta Ads yang disediakan oleh WIDYA ASTUTI.
                  </p>
                  <p>
                    <strong>"Pengguna"</strong> merujuk pada individu atau entitas yang menggunakan layanan kami.
                  </p>
                  <p>
                    <strong>"Konten"</strong> merujuk pada semua materi pendidikan, informasi, dan konten digital yang tersedia di platform kami.
                  </p>
                  <p>
                    <strong>"Meta Ads"</strong> merujuk pada layanan periklanan di platform Meta (Facebook, Instagram) yang kami kelola untuk kepentingan pendidikan.
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Layanan yang Disediakan</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    WIDYA ASTUTI menyediakan layanan dalam bidang kegiatan penunjang pendidikan, meliputi:
                  </p>
                  <p>• <strong>Konsultasi Pendidikan:</strong> Bimbingan profesional untuk pengembangan kurikulum dan metode pembelajaran</p>
                  <p>• <strong>Meta Ads Integration:</strong> Pengelolaan kampanye periklanan digital untuk institusi pendidikan</p>
                  <p>• <strong>Workshop & Training:</strong> Pelatihan untuk pengajar dalam menguasai teknologi pendidikan modern</p>
                  <p>• <strong>Platform Digital:</strong> Akses ke platform pembelajaran online dan sumber daya pendidikan</p>
                  <p>
                    Kami berhak mengubah, menambah, atau menghentikan layanan sewaktu-waktu dengan pemberitahuan terlebih dahulu.
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Kewajiban Pengguna</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Sebagai pengguna layanan WIDYA ASTUTI, Anda setuju untuk:
                  </p>
                  <p>• Memberikan informasi yang akurat dan terkini saat pendaftaran</p>
                  <p>• Menggunakan layanan hanya untuk tujuan pendidikan yang sah</p>
                  <p>• Tidak membagikan akses login kepada pihak ketiga yang tidak berwenang</p>
                  <p>• Menghormati hak kekayaan intelektual dari konten yang disediakan</p>
                  <p>• Tidak melakukan aktivitas yang merugikan atau ilegal melalui platform kami</p>
                  <p>• Mematuhi semua peraturan dan kebijakan yang berlaku</p>
                  <p>• Melaporkan masalah atau pelanggaran kepada tim kami</p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Hak dan Kewajiban WIDYA ASTUTI</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    <strong>Hak Kami:</strong>
                  </p>
                  <p>• Menyediakan layanan pendidikan berkualitas sesuai standar industri</p>
                  <p>• Mengelola dan mengoptimalkan kampanye Meta Ads untuk kepentingan klien</p>
                  <p>• Memperbarui konten dan materi pembelajaran secara berkala</p>
                  <p>• Menangguhkan atau menghentikan akses pengguna yang melanggar syarat</p>
                  <p>• Menggunakan data anonim untuk peningkatan layanan</p>
                  
                  <p>
                    <strong>Kewajiban Kami:</strong>
                  </p>
                  <p>• Menjaga kerahasiaan data pribadi pengguna</p>
                  <p>• Memberikan dukungan teknis dan konsultasi yang dibutuhkan</p>
                  <p>• Memastikan ketersediaan platform dengan uptime minimal 99%</p>
                  <p>• Memberikan transparansi mengenai biaya dan layanan</p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">6. Biaya dan Pembayaran</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Biaya layanan bervariasi tergantung pada jenis layanan yang dipilih:
                  </p>
                  <p>• <strong>Konsultasi Pendidikan:</strong> Rp 500.000 - Rp 2.000.000 per sesi</p>
                  <p>• <strong>Meta Ads Management:</strong> 15-20% dari budget iklan (minimum Rp 1.000.000)</p>
                  <p>• <strong>Workshop & Training:</strong> Rp 1.500.000 - Rp 5.000.000 per sesi</p>
                  <p>• <strong>Platform Access:</strong> Rp 100.000 - Rp 500.000 per bulan</p>
                  
                  <p>
                    Pembayaran dilakukan melalui transfer bank ke rekening yang telah ditentukan. 
                    Semua pembayaran bersifat non-refundable kecuali ada kesepakatan khusus.
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">7. Kekayaan Intelektual</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Semua konten, materi, dan sumber daya yang disediakan oleh WIDYA ASTUTI dilindungi 
                    oleh hukum kekayaan intelektual. Pengguna diperbolehkan:
                  </p>
                  <p>• Mengakses dan menggunakan konten untuk tujuan pembelajaran pribadi</p>
                  <p>• Mengunduh materi untuk penggunaan offline selama periode berlangganan</p>
                  <p>• Mencetak materi untuk referensi pribadi</p>
                  
                  <p>
                    Pengguna dilarang:
                  </p>
                  <p>• Mendistribusikan ulang konten tanpa izin tertulis</p>
                  <p>• Memodifikasi atau mengadaptasi konten untuk tujuan komersial</p>
                  <p>• Mengklaim kepemilikan atas konten yang disediakan</p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">8. Privasi dan Data Pribadi</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Penggunaan data pribadi Anda diatur oleh Kebijakan Privasi kami yang terpisah. 
                    Dengan menggunakan layanan kami, Anda setuju dengan pengumpulan, penggunaan, 
                    dan pemrosesan data sesuai kebijakan privasi yang berlaku.
                  </p>
                  <p>
                    Kami berkomitmen untuk melindungi data pribadi Anda dan tidak akan 
                    membagikannya kepada pihak ketiga tanpa persetujuan Anda, kecuali 
                    diwajibkan oleh hukum.
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">9. Batasan Tanggung Jawab</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    WIDYA ASTUTI tidak bertanggung jawab atas:
                  </p>
                  <p>• Kerugian tidak langsung, insidental, atau konsekuensial yang timbul dari penggunaan layanan</p>
                  <p>• Keterlambatan atau gangguan layanan yang disebabkan oleh faktor di luar kendali kami</p>
                  <p>• Hasil yang dicapai pengguna dari implementasi saran atau rekomendasi kami</p>
                  <p>• Konten dari pihak ketiga yang dapat diakses melalui platform kami</p>
                  <p>• Keputusan bisnis yang dibuat berdasarkan informasi dari layanan kami</p>
                  
                  <p>
                    Tanggung jawab maksimal kami terbatas pada jumlah yang telah Anda bayarkan 
                    untuk layanan dalam periode 6 bulan terakhir.
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">10. Penghentian Layanan</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Kami berhak menghentikan atau menangguhkan akses Anda ke layanan jika:
                  </p>
                  <p>• Anda melanggar syarat dan ketentuan ini</p>
                  <p>• Anda menggunakan layanan untuk tujuan ilegal atau tidak etis</p>
                  <p>• Anda membahayakan keamanan atau integritas platform</p>
                  <p>• Anda tidak membayar biaya layanan yang jatuh tempo</p>
                  
                  <p>
                    Pengguna juga dapat menghentikan layanan kapan saja dengan memberikan 
                    pemberitahuan 30 hari sebelumnya. Biaya yang telah dibayar tidak dapat dikembalikan.
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">11. Perubahan Syarat & Ketentuan</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Kami berhak mengubah syarat dan ketentuan ini sewaktu-waktu. Perubahan akan 
                    diberitahukan melalui:
                  </p>
                  <p>• Email ke alamat yang terdaftar</p>
                  <p>• Pemberitahuan di website atau platform</p>
                  <p>• Notifikasi dalam aplikasi</p>
                  
                  <p>
                    Perubahan akan berlaku efektif 14 hari setelah pemberitahuan. 
                    Penggunaan terus menerus layanan setelah periode tersebut menunjukkan 
                    penerimaan Anda terhadap perubahan tersebut.
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">12. Penyelesaian Sengketa</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Segala sengketa yang timbul dari penggunaan layanan kami akan diselesaikan 
                    melalui tahapan berikut:
                  </p>
                  <p>1. <strong>Negosiasi:</strong> Upaya penyelesaian secara damih antara kedua belah pihak</p>
                  <p>2. <strong>Mediasi:</strong> Melibatkan mediator netral jika negosiasi gagal</p>
                  <p>3. <strong>Arbitrase:</strong> Penyelesaian melalui lembaga arbitrase yang diakui</p>
                  <p>4. <strong>Pengadilan:</strong> Sebagai upaya terakhir di pengadilan negeri Tangerang</p>
                  
                  <p>
                    Hukum yang berlaku adalah hukum Republik Indonesia dan semua sengketa 
                    akan diselesaikan dalam yurisdiksi pengadilan di Kabupaten Tangerang.
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">13. Kontak Informasi</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Untuk pertanyaan atau klarifikasi mengenai syarat dan ketentuan ini, hubungi:
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p><strong>WIDYA ASTUTI</strong></p>
                    <p>Email: legal@widyaastuti.sch.id</p>
                    <p>Telepon: 085285703582</p>
                    <p>Alamat: PERUM DUTA BANDARA PERMAI BLOK FU-I NO. 31, Jati Mulya, Kosambi, Tangerang, Banten</p>
                  </div>
                  <p>
                    Jam operasional: Senin - Jumat, 09:00 - 17:00 WIB
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">14. Ketentuan Tambahan</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Syarat dan ketentuan ini merupakan keseluruhan perjanjian antara Anda dan 
                    WIDYA ASTUTI. Jika ada bagian yang tidak berlaku, bagian lainnya tetap 
                    berlaku sepenuhnya.
                  </p>
                  <p>
                    Syarat ini berlaku efektif sejak tanggal 1 Januari 2024 dan menggantikan 
                    semua versi sebelumnya.
                  </p>
                  <p>
                    Dengan menggunakan layanan kami, Anda menyatakan bahwa Anda telah membaca, 
                    memahami, dan setuju untuk terikat oleh syarat dan ketentuan ini.
                  </p>
                </div>
              </section>
            </CardContent>
          </Card>

          {/* Agreement Section */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <CardContent className="p-6 text-center">
              <AlertCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Penting: Baca dengan Teliti
              </h3>
              <p className="text-gray-600 mb-4">
                Pastikan Anda membaca dan memahami semua syarat dan ketentuan sebelum 
                menggunakan layanan kami. Penggunaan layanan berarti Anda menerima 
                semua ketentuan yang berlaku.
              </p>
              <div className="flex justify-center space-x-4">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Saya Setuju
                </Button>
                <Button variant="outline" className="border-gray-300 text-gray-700">
                  Hubungi Legal
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Last Updated */}
          <div className="text-center text-gray-500 text-sm mt-8">
            <p>Terakhir diperbarui: 1 Januari 2024</p>
            <p className="mt-2">Versi: 1.0</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 mt-12">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold">WIDYA ASTUTI</h3>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            Meta Ads Education Specialist - Kegiatan Penunjang Pendidikan
          </p>
          <div className="flex justify-center space-x-6 text-gray-400 text-sm">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
          <div className="border-t border-gray-800 mt-6 pt-6 text-gray-400 text-sm">
            <p>&copy; 2024 WIDYA ASTUTI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}