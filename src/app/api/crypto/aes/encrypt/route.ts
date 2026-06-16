import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { plaintext, key, keySize } = await request.json()

    if (!plaintext) {
      return NextResponse.json(
        { error: 'Plaintext diperlukan' },
        { status: 400 }
      )
    }

    if (!key) {
      return NextResponse.json(
        { error: 'Kunci diperlukan' },
        { status: 400 }
      )
    }

    // Convert text to bytes
    const textEncoder = new TextEncoder()
    const plaintextBytes = textEncoder.encode(plaintext)

    // Prepare key - pad or truncate to appropriate length
    const keyBytes = prepareKey(key, keySize || '128')

    // Generate random IV
    const iv = new Uint8Array(16)
    crypto.getRandomValues(iv)

    // Import key
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyBytes,
      { name: 'AES-CBC' },
      false,
      ['encrypt']
    )

    // Encrypt
    const encryptedBuffer = await crypto.subtle.encrypt(
      { name: 'AES-CBC', iv },
      cryptoKey,
      plaintextBytes
    )

    // Combine IV and encrypted data
    const combined = new Uint8Array(iv.length + encryptedBuffer.byteLength)
    combined.set(iv)
    combined.set(new Uint8Array(encryptedBuffer), iv.length)

    // Convert to Base64
    const ciphertext = btoa(String.fromCharCode(...combined))

    return NextResponse.json({
      plaintext,
      key: key.substring(0, 8) + '...',
      keySize: keySize || '128',
      ciphertext
    })
  } catch (error) {
    console.error('AES Encryption Error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat enkripsi' },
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