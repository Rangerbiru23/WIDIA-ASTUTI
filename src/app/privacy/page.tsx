'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Shield, Eye, Database, UserCheck, Lock } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">WIDYA ASTUTI</h1>
                <p className="text-xs text-gray-600">Privacy Policy</p>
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
              Kebijakan Privasi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">WIDYA ASTUTI</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Kami berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda dalam menggunakan layanan pendidikan dan Meta Ads kami.
            </p>
          </div>

          {/* Privacy Principles */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Transparansi</h3>
                <p className="text-sm text-gray-600">
                  Kami jelas tentang data apa yang kami kumpulkan dan mengapa kami membutuhkannya
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Keamanan Data</h3>
                <p className="text-sm text-gray-600">
                  Data Anda dilindungi dengan enkripsi dan keamanan berlapis
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserCheck className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Kontrol Pengguna</h3>
                <p className="text-sm text-gray-600">
                  Anda memiliki kontrol penuh atas data pribadi Anda
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Privacy Policy Content */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lock className="w-5 h-5 mr-2 text-blue-600" />
                Kebijakan Privasi Lengkap
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Informasi yang Kami Kumpulkan</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    <strong>Informasi Pribadi:</strong> Nama, email, nomor telepon, alamat, dan informasi identitas lainnya yang Anda berikan saat mendaftar layanan kami.
                  </p>
                  <p>
                    <strong>Informasi Pendidikan:</strong> Data terkait kegiatan pendidikan, riwayat pembelajaran, preferensi mata pelajaran, dan progres belajar.
                  </p>
                  <p>
                    <strong>Informasi Penggunaan:</strong> Data tentang bagaimana Anda menggunakan layanan kami, termasuk interaksi dengan platform Meta Ads.
                  </p>
                  <p>
                    <strong>Informasi Teknis:</strong> Alamat IP, jenis browser, perangkat, dan informasi teknis lainnya untuk keperluan analitik.
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Cara Kami Menggunakan Informasi Anda</h3>
                <div className="space-y-3 text-gray-600">
                  <p>• Menyediakan dan meningkatkan layanan pendidikan kami</p>
                  <p>• Mempersonalisasi pengalaman belajar Anda</p>
                  <p>• Mengelola kampanye Meta Ads untuk kepentingan pendidikan</p>
                  <p>• Mengirimkan informasi penting terkait layanan</p>
                  <p>• Menganalisis penggunaan untuk pengembangan produk</p>
                  <p>• Memastikan keamanan dan mencegah penyalahgunaan</p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Berbagi Informasi</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    <strong>Meta Platforms:</strong> Kami berbagi data yang diperlukan untuk menjalankan kampanye Meta Ads sesuai dengan kebijakan privasi Meta.
                  </p>
                  <p>
                    <strong>Partner Pendidikan:</strong> Dengan persetujuan Anda, kami dapat berbagi informasi dengan mitra pendidikan tepercaya.
                  </p>
                  <p>
                    <strong>Penyedia Layanan:</strong> Pihak ketiga yang membantu kami menyediakan layanan, seperti hosting dan analytics.
                  </p>
                  <p>
                    <strong>Otoritas Hukum:</strong> Jika diwajibkan oleh hukum atau untuk melindungi hak-hak kami.
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Keamanan Data</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Kami menggunakan langkah-langkah keamanan berlapis untuk melindungi data Anda:
                  </p>
                  <p>• Enkripsi data selama transmisi dan penyimpanan</p>
                  <p>• Akses terbatas hanya untuk staf yang berwenang</p>
                  <p>• Audit keamanan rutin dan pembaruan sistem</p>
                  <p>• Backup data terencana untuk pemulihan darurat</p>
                  <p>• Kepatuhan terhadap standar keamanan industri</p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Hak Anda Sebagai Pengguna</h3>
                <div className="space-y-3 text-gray-600">
                  <p>• <strong>Akses:</strong> Anda dapat meminta salinan data pribadi Anda</p>
                  <p>• <strong>Koreksi:</strong> Anda dapat memperbarui informasi yang tidak akurat</p>
                  <p>• <strong>Penghapusan:</strong> Anda dapat meminta penghapusan data pribadi Anda</p>
                  <p>• <strong>Pembatasan:</strong> Anda dapat membatasi pemrosesan data Anda</p>
                  <p>• <strong>Portabilitas:</strong> Anda dapat mentransfer data Anda ke layanan lain</p>
                  <p>• <strong>Penolakan:</strong> Anda dapat menolak pemrosesan data tertentu</p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">6. Cookies dan Tracking</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Kami menggunakan cookies dan teknologi tracking untuk:
                  </p>
                  <p>• Mengingat preferensi Anda</p>
                  <p>• Menganalisis penggunaan website</p>
                  <p>• Mengoptimalkan kampanye Meta Ads</p>
                  <p>• Menyediakan konten yang relevan</p>
                  <p>Anda dapat mengelola preferensi cookie melalui pengaturan browser.</p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">7. Retensi Data</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Kami menyimpan data Anda selama diperlukan untuk:
                  </p>
                  <p>• Menyediakan layanan pendidikan</p>
                  <p>• Memenuhi kewajiban hukum</p>
                  <p>• Menyelesaikan perselisihan</p>
                  <p>• Melaksanakan perjanjian kami</p>
                  <p>Data akan dihapus secara aman ketika tidak lagi diperlukan.</p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">8. Perubahan Kebijakan</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu. Perubahan akan diberitahukan melalui:
                  </p>
                  <p>• Email ke alamat yang terdaftar</p>
                  <p>• Pemberitahuan di website kami</p>
                  <p>• Notifikasi dalam aplikasi</p>
                  <p>Penggunaan terus menerus layanan kami berarti Anda menerima perubahan tersebut.</p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">9. Kontak Privasi</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Jika Anda memiliki pertanyaan tentang kebijakan privasi kami atau ingin menggunakan hak privasi Anda, hubungi:
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p><strong>WIDYA ASTUTI</strong></p>
                    <p>Email: privacy@widyaastuti.sch.id</p>
                    <p>Telepon: 085285703582</p>
                    <p>Alamat: PERUM DUTA BANDARA PERMAI BLOK FU-I NO. 31, Jati Mulya, Kosambi, Tangerang, Banten</p>
                  </div>
                  <p>
                    Kami akan merespons permintaan Anda dalam waktu 14 hari kerja.
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">10. Hukum yang Berlaku</h3>
                <div className="space-y-3 text-gray-600">
                  <p>
                    Kebijakan privasi ini diatur oleh hukum Republik Indonesia. Segala sengketa akan diselesaikan melalui perundingan baik-baik atau melalui yurisdiksi pengadilan yang berwenang.
                  </p>
                  <p>
                    Kebijakan ini berlaku efektif sejak tanggal 1 Januari 2024.
                  </p>
                </div>
              </section>
            </CardContent>
          </Card>

          {/* Last Updated */}
          <div className="text-center text-gray-500 text-sm">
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
              <Shield className="w-5 h-5 text-white" />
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