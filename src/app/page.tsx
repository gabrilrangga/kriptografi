'use client'

import { useState } from 'react'
import { Shield, Lock, Unlock, Info } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import CryptoAlgorithm from '@/components/CryptoAlgorithm'

export default function Home() {
  const [activeAlgorithm, setActiveAlgorithm] = useState<string>('caesar')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-12 h-12 text-emerald-600 dark:text-emerald-500" />
            <div>
              <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50">
                KriptoGuard
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-lg">
                Platform Pembelajaran Kriptografi
              </p>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Website interaktif untuk mempelajari dan mempraktikkan berbagai algoritma enkripsi dan dekripsi.
            Cocok untuk pembelajaran di mata kuliah kriptografi.
          </p>
        </header>

        {/* Main Content */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-emerald-600 dark:text-emerald-500" />
              Algoritma Kriptografi
            </CardTitle>
            <CardDescription>
              Pilih algoritma enkripsi yang ingin Anda pelajari dan praktikkan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeAlgorithm} onValueChange={setActiveAlgorithm}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="caesar" className="gap-2">
                  <Shield className="w-4 h-4" />
                  Caesar Cipher
                </TabsTrigger>
                <TabsTrigger value="vigenere" className="gap-2">
                  <Lock className="w-4 h-4" />
                  Vigenère Cipher
                </TabsTrigger>
                <TabsTrigger value="aes" className="gap-2">
                  <Unlock className="w-4 h-4" />
                  AES
                </TabsTrigger>
              </TabsList>

              <TabsContent value="caesar" className="mt-6">
                <CryptoAlgorithm algorithm="caesar" />
              </TabsContent>

              <TabsContent value="vigenere" className="mt-6">
                <CryptoAlgorithm algorithm="vigenere" />
              </TabsContent>

              <TabsContent value="aes" className="mt-6">
                <CryptoAlgorithm algorithm="aes" />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Info Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-600 dark:text-blue-500" />
              Tentang Algoritma
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-50">Caesar Cipher</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Algoritma substitusi sederhana yang menggeser setiap huruf dalam plaintext dengan jumlah posisi tertentu.
                Merupakan salah satu algoritma kriptografi tertua dan paling sederhana.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-50">Vigenère Cipher</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Metode enkripsi polyalphabetic yang menggunakan kata kunci untuk menggeser huruf-huruf dalam plaintext.
                Setiap huruf dalam kata kunci menentukan jumlah pergeseran yang berbeda.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-50">AES (Advanced Encryption Standard)</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Standar enkripsi modern yang menggunakan algoritma symmetric key dengan panjang kunci 128, 192, atau 256 bit.
                Sangat aman dan digunakan secara luas untuk mengamankan data sensitif.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="mt-8 text-center text-slate-600 dark:text-slate-400 text-sm py-6">
          <p>KriptoGuard - Platform Pembelajaran Kriptografi</p>
          <p className="mt-1">Dibuat untuk Tugas Mata Kuliah Kriptografi</p>
        </footer>
      </div>
    </div>
  )
}