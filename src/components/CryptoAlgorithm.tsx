'use client'

import { useState } from 'react'
import { Lock, Unlock, Copy, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useToast } from '@/hooks/use-toast'

interface CryptoAlgorithmProps {
  algorithm: 'caesar' | 'vigenere' | 'aes'
}

export default function CryptoAlgorithm({ algorithm }: CryptoAlgorithmProps) {
  const [plaintext, setPlaintext] = useState('')
  const [ciphertext, setCiphertext] = useState('')
  const [key, setKey] = useState('3')
  const [keySize, setKeySize] = useState('128')
  const [copied, setCopied] = useState(false)
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt')
  const { toast } = useToast()

  const handleEncrypt = async () => {
    if (!plaintext) {
      toast({
        title: 'Error',
        description: 'Mohon masukkan plaintext',
        variant: 'destructive'
      })
      return
    }

    if (!key) {
      toast({
        title: 'Error',
        description: 'Mohon masukkan kunci enkripsi',
        variant: 'destructive'
      })
      return
    }

    try {
      const response = await fetch(`/api/crypto/${algorithm}/encrypt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plaintext, key, keySize })
      })

      if (!response.ok) {
        throw new Error('Enkripsi gagal')
      }

      const data = await response.json()
      setCiphertext(data.ciphertext)
      toast({
        title: 'Berhasil',
        description: 'Teks berhasil dienkripsi'
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Terjadi kesalahan saat mengenkripsi',
        variant: 'destructive'
      })
    }
  }

  const handleDecrypt = async () => {
    if (!ciphertext) {
      toast({
        title: 'Error',
        description: 'Mohon masukkan ciphertext',
        variant: 'destructive'
      })
      return
    }

    if (!key) {
      toast({
        title: 'Error',
        description: 'Mohon masukkan kunci dekripsi',
        variant: 'destructive'
      })
      return
    }

    try {
      const response = await fetch(`/api/crypto/${algorithm}/decrypt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ciphertext, key, keySize })
      })

      if (!response.ok) {
        throw new Error('Dekripsi gagal')
      }

      const data = await response.json()
      setPlaintext(data.plaintext)
      toast({
        title: 'Berhasil',
        description: 'Teks berhasil didekripsi'
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Terjadi kesalahan saat mendekripsi',
        variant: 'destructive'
      })
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    toast({
      title: 'Disalin',
      description: 'Teks telah disalin ke clipboard'
    })
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Algorithm-specific Key Input */}
      <div className="space-y-2">
        <Label>Kunci Enkripsi</Label>
        {algorithm === 'caesar' && (
          <div className="space-y-2">
            <Input
              type="number"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Masukkan jumlah pergeseran (contoh: 3)"
              className="w-full"
            />
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Caesar Cipher menggunakan angka sebagai kunci untuk menentukan berapa banyak pergeseran huruf.
              Contoh: kunci 3 akan mengubah 'A' menjadi 'D'.
            </p>
          </div>
        )}
        {algorithm === 'vigenere' && (
          <div className="space-y-2">
            <Input
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Masukkan kata kunci (contoh: SECRET)"
              className="w-full"
            />
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Vigenère Cipher menggunakan kata sebagai kunci. Setiap huruf dalam kunci menentukan pergeseran yang berbeda.
              Contoh: kunci 'SECRET' akan menggunakan S, E, C, R, E, T secara berurutan.
            </p>
          </div>
        )}
        {algorithm === 'aes' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Panjang Kunci</Label>
              <Select value={keySize} onValueChange={setKeySize}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="128">128 bit</SelectItem>
                  <SelectItem value="192">192 bit</SelectItem>
                  <SelectItem value="256">256 bit</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Input
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Masukkan kunci (minimal 16 karakter)"
              className="w-full"
            />
            <p className="text-sm text-slate-600 dark:text-slate-400">
              AES menggunakan kunci panjang. Untuk AES-128 gunakan minimal 16 karakter, AES-192 gunakan 24 karakter,
              dan AES-256 gunakan 32 karakter untuk keamanan maksimal.
            </p>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Plaintext Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-base font-semibold">Plaintext (Teks Asli)</Label>
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyToClipboard(plaintext)}
              disabled={!plaintext}
              className="gap-2"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Salin
            </Button>
          </div>
          <Textarea
            value={plaintext}
            onChange={(e) => setPlaintext(e.target.value)}
            placeholder="Masukkan teks yang akan dienkripsi..."
            className="min-h-32 resize-none"
          />
          <Button
            onClick={handleEncrypt}
            className="w-full gap-2"
            disabled={!plaintext || !key}
          >
            <Lock className="w-4 h-4" />
            Enkripsi
          </Button>
        </div>

        {/* Ciphertext Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-base font-semibold">Ciphertext (Teks Terenkripsi)</Label>
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyToClipboard(ciphertext)}
              disabled={!ciphertext}
              className="gap-2"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Salin
            </Button>
          </div>
          <Textarea
            value={ciphertext}
            onChange={(e) => setCiphertext(e.target.value)}
            placeholder="Hasil enkripsi akan muncul di sini..."
            className="min-h-32 resize-none"
          />
          <Button
            onClick={handleDecrypt}
            className="w-full gap-2"
            disabled={!ciphertext || !key}
          >
            <Unlock className="w-4 h-4" />
            Dekripsi
          </Button>
        </div>
      </div>

      {/* Alert for AES */}
      {algorithm === 'aes' && (
        <Alert>
          <AlertDescription className="text-sm">
            <strong>Perhatian:</strong> AES menghasilkan ciphertext dalam format Base64. Hasil enkripsi akan berbeda
            setiap kali dijalankan meskipun menggunakan kunci yang sama karena penggunaan initialization vector (IV)
            secara acak untuk keamanan yang lebih tinggi.
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}