'use client'
import { useState, useCallback } from 'react'
import Link from 'next/link'

type Operation = {
  id: string
  type: string
  label: string
}

const OPERATIONS = [
  { type: 'base64_encode', label: 'Base64 Encode' },
  { type: 'base64_decode', label: 'Base64 Decode' },
  { type: 'url_encode', label: 'URL Encode' },
  { type: 'url_decode', label: 'URL Decode' },
  { type: 'hex_encode', label: 'Hex Encode' },
  { type: 'hex_decode', label: 'Hex Decode' },
  { type: 'json_format', label: 'JSON Prettify' },
  { type: 'json_minify', label: 'JSON Minify' },
  { type: 'reverse', label: 'Reverse Text' },
  { type: 'uppercase', label: 'To Uppercase' },
  { type: 'lowercase', label: 'To Lowercase' },
  { type: 'rot13', label: 'ROT13' },
  { type: 'sha256', label: 'SHA-256 Hash' },
  { type: 'md5', label: 'MD5 Hash' },
  { type: 'length', label: 'Character Count' },
  { type: 'trim', label: 'Trim Whitespace' },
]

function md5(input: string): string {
  function safeAdd(x: number, y: number): number {
    const lsw = (x & 0xFFFF) + (y & 0xFFFF)
    const msw = (x >> 16) + (y >> 16) + (lsw >> 16)
    return (msw << 16) | (lsw & 0xFFFF)
  }
  function bitRotateLeft(num: number, cnt: number): number {
    return (num << cnt) | (num >>> (32 - cnt))
  }
  function md5cmn(q: number, a: number, b: number, x: number, s: number, t: number): number {
    return safeAdd(bitRotateLeft(safeAdd(safeAdd(a, q), safeAdd(x, t)), s), b)
  }
  function md5ff(a: number, b: number, c: number, d: number, x: number, s: number, t: number): number {
    return md5cmn((b & c) | (~b & d), a, b, x, s, t)
  }
  function md5gg(a: number, b: number, c: number, d: number, x: number, s: number, t: number): number {
    return md5cmn((b & d) | (c & ~d), a, b, x, s, t)
  }
  function md5hh(a: number, b: number, c: number, d: number, x: number, s: number, t: number): number {
    return md5cmn(b ^ c ^ d, a, b, x, s, t)
  }
  function md5ii(a: number, b: number, c: number, d: number, x: number, s: number, t: number): number {
    return md5cmn(c ^ (b | ~d), a, b, x, s, t)
  }
  function binlMD5(x: number[], len: number): number[] {
    x[len >> 5] |= 0x80 << (len % 32)
    x[(((len + 64) >>> 9) << 4) + 14] = len
    let i, olda, oldb, oldc, oldd
    let a = 1732584193, b = -271733879, c = -1732584194, d = 271733878
    for (i = 0; i < x.length; i += 16) {
      olda = a; oldb = b; oldc = c; oldd = d
      a = md5ff(a, b, c, d, x[i], 7, -680876936); d = md5ff(d, a, b, c, x[i+1], 12, -389564586)
      c = md5ff(c, d, a, b, x[i+2], 17, 606105819); b = md5ff(b, c, d, a, x[i+3], 22, -1044525330)
      a = md5ff(a, b, c, d, x[i+4], 7, -176418897); d = md5ff(d, a, b, c, x[i+5], 12, 1200080426)
      c = md5ff(c, d, a, b, x[i+6], 17, -1473231341); b = md5ff(b, c, d, a, x[i+7], 22, -45705983)
      a = md5ff(a, b, c, d, x[i+8], 7, 1770035416); d = md5ff(d, a, b, c, x[i+9], 12, -1958414417)
      c = md5ff(c, d, a, b, x[i+10], 17, -42063); b = md5ff(b, c, d, a, x[i+11], 22, -1990404162)
      a = md5ff(a, b, c, d, x[i+12], 7, 1804603682); d = md5ff(d, a, b, c, x[i+13], 12, -40341101)
      c = md5ff(c, d, a, b, x[i+14], 17, -1502002290); b = md5ff(b, c, d, a, x[i+15], 22, 1236535329)
      a = md5gg(a, b, c, d, x[i+1], 5, -165796510); d = md5gg(d, a, b, c, x[i+6], 9, -1069501632)
      c = md5gg(c, d, a, b, x[i+11], 14, 643717713); b = md5gg(b, c, d, a, x[i], 20, -373897302)
      a = md5gg(a, b, c, d, x[i+5], 5, -701558691); d = md5gg(d, a, b, c, x[i+10], 9, 38016083)
      c = md5gg(c, d, a, b, x[i+15], 14, -660478335); b = md5gg(b, c, d, a, x[i+4], 20, -405537848)
      a = md5gg(a, b, c, d, x[i+9], 5, 568446438); d = md5gg(d, a, b, c, x[i+14], 9, -1019803690)
      c = md5gg(c, d, a, b, x[i+3], 14, -187363961); b = md5gg(b, c, d, a, x[i+8], 20, 1163531501)
      a = md5gg(a, b, c, d, x[i+13], 5, -1444681467); d = md5gg(d, a, b, c, x[i+2], 9, -51403784)
      c = md5gg(c, d, a, b, x[i+7], 14, 1735328473); b = md5gg(b, c, d, a, x[i+12], 20, -1926607734)
      a = md5hh(a, b, c, d, x[i+5], 4, -378558); d = md5hh(d, a, b, c, x[i+8], 11, -2022574463)
      c = md5hh(c, d, a, b, x[i+11], 16, 1839030562); b = md5hh(b, c, d, a, x[i+14], 23, -35309556)
      a = md5hh(a, b, c, d, x[i+1], 4, -1530992060); d = md5hh(d, a, b, c, x[i+4], 11, 1272893353)
      c = md5hh(c, d, a, b, x[i+7], 16, -155497632); b = md5hh(b, c, d, a, x[i+10], 23, -1094730640)
      a = md5hh(a, b, c, d, x[i+13], 4, 681279174); d = md5hh(d, a, b, c, x[i], 11, -358537222)
      c = md5hh(c, d, a, b, x[i+3], 16, -722521979); b = md5hh(b, c, d, a, x[i+6], 23, 76029189)
      a = md5hh(a, b, c, d, x[i+9], 4, -640364487); d = md5hh(d, a, b, c, x[i+12], 11, -421815835)
      c = md5hh(c, d, a, b, x[i+15], 16, 530742520); b = md5hh(b, c, d, a, x[i+2], 23, -995338651)
      a = md5ii(a, b, c, d, x[i], 6, -198630844); d = md5ii(d, a, b, c, x[i+7], 10, 1126891415)
      c = md5ii(c, d, a, b, x[i+14], 15, -1416354905); b = md5ii(b, c, d, a, x[i+5], 21, -57434055)
      a = md5ii(a, b, c, d, x[i+12], 6, 1700485571); d = md5ii(d, a, b, c, x[i+3], 10, -1894986606)
      c = md5ii(c, d, a, b, x[i+10], 15, -1051523); b = md5ii(b, c, d, a, x[i+1], 21, -2054922799)
      a = md5ii(a, b, c, d, x[i+8], 6, 1873313359); d = md5ii(d, a, b, c, x[i+15], 10, -30611744)
      c = md5ii(c, d, a, b, x[i+6], 15, -1560198380); b = md5ii(b, c, d, a, x[i+13], 21, 1309151649)
      a = md5ii(a, b, c, d, x[i+4], 6, -145523070); d = md5ii(d, a, b, c, x[i+11], 10, -1120210379)
      c = md5ii(c, d, a, b, x[i+2], 15, 718787259); b = md5ii(b, c, d, a, x[i+9], 21, -343485551)
      a = safeAdd(a, olda); b = safeAdd(b, oldb); c = safeAdd(c, oldc); d = safeAdd(d, oldd)
    }
    return [a, b, c, d]
  }
  function binl2rstr(input: number[]): string {
    let output = ''
    for (let i = 0; i < input.length * 32; i += 8) output += String.fromCharCode((input[i >> 5] >>> (i % 32)) & 0xFF)
    return output
  }
  function rstr2binl(input: string): number[] {
    const output: number[] = new Array(input.length >> 2).fill(0)
    for (let i = 0; i < input.length * 8; i += 8) output[i >> 5] |= (input.charCodeAt(i / 8) & 0xFF) << (i % 32)
    return output
  }
  function rstr2hex(input: string): string {
    const hexTab = '0123456789abcdef'; let output = ''
    for (let i = 0; i < input.length; i++) {
      const x = input.charCodeAt(i)
      output += hexTab.charAt((x >>> 4) & 0x0F) + hexTab.charAt(x & 0x0F)
    }
    return output
  }
  function str2rstrUTF8(input: string): string {
    return unescape(encodeURIComponent(input))
  }
  return rstr2hex(binl2rstr(binlMD5(rstr2binl(str2rstrUTF8(input)), str2rstrUTF8(input).length * 8)))
}

async function sha256(input: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(input)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

function rot13(input: string): string {
  return input.replace(/[a-zA-Z]/g, (c) => {
    const base = c <= 'Z' ? 65 : 97
    return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base)
  })
}

function hexEncode(input: string): string {
  return Array.from(input).map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join(' ')
}

function hexDecode(input: string): string {
  return input.replace(/\s+/g, '').match(/.{2}/g)?.map(h => String.fromCharCode(parseInt(h, 16))).join('') ?? input
}

async function applyOperation(op: string, input: string): Promise<string> {
  try {
    switch (op) {
      case 'base64_encode': return btoa(unescape(encodeURIComponent(input)))
      case 'base64_decode': return decodeURIComponent(escape(atob(input)))
      case 'url_encode': return encodeURIComponent(input)
      case 'url_decode': return decodeURIComponent(input)
      case 'hex_encode': return hexEncode(input)
      case 'hex_decode': return hexDecode(input)
      case 'json_format': return JSON.stringify(JSON.parse(input), null, 2)
      case 'json_minify': return JSON.stringify(JSON.parse(input))
      case 'reverse': return input.split('').reverse().join('')
      case 'uppercase': return input.toUpperCase()
      case 'lowercase': return input.toLowerCase()
      case 'rot13': return rot13(input)
      case 'sha256': return await sha256(input)
      case 'md5': return md5(input)
      case 'length': return `Character count: ${input.length}\nWord count: ${input.trim().split(/\s+/).filter(Boolean).length}\nLine count: ${input.split('\n').length}`
      case 'trim': return input.trim()
      default: return input
    }
  } catch (e) {
    return `Error: ${(e as Error).message}`
  }
}

export default function ToolPage() {
  const [input, setInput] = useState('Hello, World!')
  const [operations, setOperations] = useState<Operation[]>([])
  const [output, setOutput] = useState('')
  const [selectedOp, setSelectedOp] = useState(OPERATIONS[0].type)
  const [copied, setCopied] = useState(false)
  const [running, setRunning] = useState(false)

  const addOperation = () => {
    const opDef = OPERATIONS.find(o => o.type === selectedOp)!
    setOperations(prev => [...prev, { id: Math.random().toString(36).slice(2), type: selectedOp, label: opDef.label }])
  }

  const removeOperation = (id: string) => {
    setOperations(prev => prev.filter(o => o.id !== id))
  }

  const runChain = useCallback(async () => {
    setRunning(true)
    let current = input
    for (const op of operations) {
      current = await applyOperation(op.type, current)
    }
    setOutput(current)
    setRunning(false)
  }, [input, operations])

  const copyOutput = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-white font-bold text-lg">🛡️ SecureKit</Link>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400 text-sm">Data Transformation Tool</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-slate-500">{operations.length} operation{operations.length !== 1 ? 's' : ''} in chain</span>
          <Link href="/pricing" className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition-colors">Upgrade</Link>
        </div>
      </header>

      {/* Operation builder */}
      <div className="bg-slate-900 border-b border-slate-800 px-6 py-3 flex flex-wrap items-center gap-3">
        <span className="text-slate-400 text-sm font-medium">Add operation:</span>
        <select
          value={selectedOp}
          onChange={e => setSelectedOp(e.target.value)}
          className="bg-slate-800 border border-slate-700 text-white text-sm px-3 py-1.5 rounded-lg focus:outline-none focus:border-indigo-500"
        >
          {OPERATIONS.map(op => (
            <option key={op.type} value={op.type}>{op.label}</option>
          ))}
        </select>
        <button onClick={addOperation} className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm px-4 py-1.5 rounded-lg transition-colors">
          + Add
        </button>
        {operations.length > 0 && (
          <>
            <div className="flex items-center gap-2 flex-wrap">
              {operations.map((op, i) => (
                <div key={op.id} className="flex items-center gap-1.5 bg-slate-700 text-slate-200 text-xs px-2.5 py-1 rounded-full">
                  <span className="text-slate-400">{i + 1}.</span>
                  {op.label}
                  <button onClick={() => removeOperation(op.id)} className="text-slate-400 hover:text-red-400 ml-1 transition-colors">x</button>
                </div>
              ))}
            </div>
            <button onClick={() => setOperations([])} className="text-slate-500 hover:text-slate-300 text-xs transition-colors">Clear chain</button>
          </>
        )}
        <button
          onClick={runChain}
          disabled={operations.length === 0 || running}
          className="ml-auto bg-green-600 hover:bg-green-500 disabled:bg-slate-700 disabled:text-slate-500 text-white text-sm font-medium px-6 py-1.5 rounded-lg transition-colors"
        >
          {running ? 'Running...' : '▶ Run'}
        </button>
      </div>

      {/* Main panels */}
      <div className="flex-1 grid md:grid-cols-2 gap-0 divide-x divide-slate-800">
        {/* Input */}
        <div className="flex flex-col">
          <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Input</span>
            <span className="text-slate-600 text-xs">{input.length} chars</span>
          </div>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Paste your data here..."
            className="flex-1 bg-slate-950 text-slate-100 p-4 resize-none font-mono text-sm focus:outline-none min-h-96"
          />
        </div>

        {/* Output */}
        <div className="flex flex-col">
          <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Output</span>
            <button
              onClick={copyOutput}
              disabled={!output}
              className="text-xs text-indigo-400 hover:text-indigo-300 disabled:text-slate-600 transition-colors"
            >
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
          </div>
          <textarea
            value={output}
            readOnly
            placeholder="Output will appear here after clicking Run..."
            className="flex-1 bg-slate-950 text-green-400 p-4 resize-none font-mono text-sm focus:outline-none min-h-96 cursor-default"
          />
        </div>
      </div>

      {/* Footer hint */}
      <div className="bg-slate-900 border-t border-slate-800 px-6 py-2 text-center text-xs text-slate-600">
        🔒 All processing happens in your browser. No data is ever sent to our servers.
      </div>
    </div>
  )
}
