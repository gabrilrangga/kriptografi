import { NextRequest, NextResponse } from 'next/server'

// Caesar Cipher Implementation
function caesarCipher(text: string, shift: number, decrypt: boolean = false): string {
  const actualShift = decrypt ? -shift : shift
  return text.split('').map(char => {
    if (char.match(/[a-z]/i)) {
      const code = char.charCodeAt(0)
      const base = code >= 65 && code <= 90 ? 65 : 97
      return String.fromCharCode(((code - base + actualShift) % 26 + 26) % 26 + base)
    }
    return char
  }).join('')
}

export async function POST(request: NextRequest) {
  try {
    const { plaintext, key } = await request.json()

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

    const shift = parseInt(key, 10)

    if (isNaN(shift) || shift < 0) {
      return NextResponse.json(
        { error: 'Kunci harus berupa angka positif' },
        { status: 400 }
      )
    }

    const ciphertext = caesarCipher(plaintext, shift, false)

    return NextResponse.json({
      plaintext,
      key: shift.toString(),
      ciphertext
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat enkripsi' },
      { status: 500 }
    )
  }
}