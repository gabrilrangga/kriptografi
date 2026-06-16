import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { ciphertext, key, keySize } = await request.json()

    if (!ciphertext) {
      return NextResponse.json(
        { error: 'Ciphertext diperlukan' },
        { status: 400 }
      )
    }

    if (!key) {
      return NextResponse.json(
        { error: 'Kunci diperlukan' },
        { status: 400 }
      )
    }

    // Decode Base64
    const binaryString = atob(ciphertext)
    const combined = new Uint8Array(binaryString.length)
    for (let i = 0; i < binaryString.length; i++) {
      combined[i] = binaryString.charCodeAt(i)
    }

    // Extract IV (first 16 bytes)
    const iv = combined.slice(0, 16)
    const encryptedData = combined.slice(16)

    // Prepare key - pad or truncate to appropriate length
    const keyBytes = prepareKey(key, keySize || '128')

    // Import key
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyBytes,
      { name: 'AES-CBC' },
      false,
      ['decrypt']
    )

    // Decrypt
    const decryptedBuffer = await crypto.subtle.decrypt(
      { name: 'AES-CBC', iv },
      cryptoKey,
      encryptedData
    )

    // Convert bytes back to text
    const textDecoder = new TextDecoder()
    const plaintext = textDecoder.decode(decryptedBuffer)

    return NextResponse.json({
      ciphertext,
      keySize: keySize || '128',
      plaintext
    })
  } catch (error) {
    console.error('AES Decryption Error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat dekripsi. Pastikan kunci yang benar digunakan.' },
      { status: 500 }
    )
  }
}

function prepareKey(key: string, keySize: string): Uint8Array {
  const encoder = new TextEncoder()
  let bytes = encoder.encode(key)

  // Determine target length in bytes
  const targetLength = keySize === '128' ? 16 : keySize === '192' ? 24 : 32

  // If key is too short, pad with zeros
  if (bytes.length < targetLength) {
    const padded = new Uint8Array(targetLength)
    padded.set(bytes)
    return padded
  }

  // If key is too long, truncate
  return bytes.slice(0, targetLength)
}