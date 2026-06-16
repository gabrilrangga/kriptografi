import { NextRequest, NextResponse } from 'next/server'

// Vigenère Cipher Implementation
function vigenereCipher(text: string, key: string, decrypt: boolean = false): string {
  const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '')
  if (cleanKey.length === 0) return text

  let result = ''
  let keyIndex = 0

  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (char.match(/[a-z]/i)) {
      const code = char.charCodeAt(0)
      const base = code >= 65 && code <= 90 ? 65 : 97
      const textChar = code - base
      const keyChar = cleanKey.charCodeAt(keyIndex % cleanKey.length) - 65
      const shift = decrypt ? -keyChar : keyChar

      result += String.fromCharCode(((textChar + shift) % 26 + 26) % 26 + base)
      keyIndex++
    } else {
      result += char
    }
  }

  return result
}

export async function POST(request: NextRequest) {
  try {
    const { ciphertext, key } = await request.json()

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

    const plaintext = vigenereCipher(ciphertext, key, true)

    return NextResponse.json({
      ciphertext,
      key,
      plaintext
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat dekripsi' },
      { status: 500 }
    )
  }
}