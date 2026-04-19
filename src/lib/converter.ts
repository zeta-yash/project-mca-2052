/**
 * Rule-based C → C++ converter
 * Handles the most common patterns from MCA 2052 lab programs
 */

type ConversionRule = { pattern: RegExp; replacement: string | ((...args: string[]) => string) }

const C_TO_CPP_RULES: ConversionRule[] = [
  // Headers
  { pattern: /#include\s*<stdio\.h>/g,   replacement: '#include<iostream>' },
  { pattern: /#include\s*<stdlib\.h>/g,  replacement: '#include<cstdlib>' },
  { pattern: /#include\s*<string\.h>/g,  replacement: '#include<cstring>' },
  { pattern: /#include\s*<math\.h>/g,    replacement: '#include<cmath>' },

  // Namespace
  { pattern: /(#include<iostream>)/g,    replacement: '$1\nusing namespace std;' },

  // NULL → nullptr
  { pattern: /\bNULL\b/g,               replacement: 'nullptr' },

  // malloc → new (struct/type)
  { pattern: /\((\w+)\s*\*\)\s*malloc\s*\(\s*sizeof\s*\(\s*\1\s*\)\s*\)/g, replacement: 'new $1' },
  { pattern: /malloc\s*\(\s*sizeof\s*\(\s*(\w+)\s*\)\s*\)/g,               replacement: 'new $1' },

  // free → delete
  { pattern: /\bfree\s*\(\s*(\w+)\s*\)/g, replacement: 'delete $1' },

  // printf → cout
  { pattern: /printf\s*\(\s*"([^"]*?\\n)"\s*\)/g, replacement: (_m: string, s: string) => {
      const content = s.replace(/\\n$/, '').replace(/\\n/g, '" << endl << "')
      return `cout << "${content}" << endl`
    }
  },
  { pattern: /printf\s*\(\s*"([^"]*?)"\s*,\s*([^)]+)\)/g, replacement: (_m: string, fmt: string, args: string) => {
      const argList = args.split(',').map(a => a.trim())
      let result = 'cout'
      const parts = fmt.split('%')
      result += ` << "${parts[0]}"`
      for (let i = 1; i < parts.length; i++) {
        const arg = argList[i - 1] || ''
        const rest = parts[i].replace(/^[difs]/, '')
        result += ` << ${arg}`
        if (rest) result += ` << "${rest}"`
      }
      return result
    }
  },
  { pattern: /printf\s*\(\s*"([^"]*)"\s*\)/g, replacement: (_m: string, s: string) => {
      const content = s.replace(/\\n/g, '" << endl << "')
      return `cout << "${content}"`
    }
  },

  // scanf → cin
  { pattern: /scanf\s*\(\s*"%[difs]"\s*,\s*&(\w+)\s*\)/g, replacement: 'cin >> $1' },
  { pattern: /scanf\s*\(\s*"%[difs]"\s*,\s*(\w+)\s*\)/g,  replacement: 'cin >> $1' },

  // struct typedef → class style comment
  { pattern: /typedef\s+struct\s+(\w+)\s*\{/g, replacement: '// struct $1 {\nstruct $1 {' },

  // int main() ensure correct signature
  { pattern: /void\s+main\s*\(\s*\)/g, replacement: 'int main()' },
]

const CPP_TO_C_RULES: ConversionRule[] = [
  { pattern: /#include<iostream>/g,       replacement: '#include<stdio.h>' },
  { pattern: /#include<cstdlib>/g,        replacement: '#include<stdlib.h>' },
  { pattern: /#include<cstring>/g,        replacement: '#include<string.h>' },
  { pattern: /#include<cmath>/g,          replacement: '#include<math.h>' },
  { pattern: /using namespace std;\n?/g,  replacement: '' },
  { pattern: /\bnullptr\b/g,             replacement: 'NULL' },
  { pattern: /\bnew\s+(\w+)\b/g,         replacement: '($1*)malloc(sizeof($1))' },
  { pattern: /\bdelete\s+(\w+)\b/g,      replacement: 'free($1)' },
  { pattern: /cout\s*<<\s*"([^"]*)"\s*<<\s*endl/g, replacement: 'printf("$1\\n")' },
  { pattern: /cout\s*<<\s*(\w+)\s*<<\s*endl/g,     replacement: 'printf("%d\\n", $1)' },
  { pattern: /cout\s*<<\s*"([^"]*)"/g,              replacement: 'printf("$1")' },
  { pattern: /cout\s*<<\s*(\w+)/g,                  replacement: 'printf("%d", $1)' },
  { pattern: /cin\s*>>\s*(\w+)/g,                   replacement: 'scanf("%d", &$1)' },
  { pattern: /int\s+main\s*\(\s*\)/g,               replacement: 'void main()' },
]

export function convertCToCpp(source: string): string {
  let result = source
  for (const rule of C_TO_CPP_RULES) {
    result = result.replace(rule.pattern, rule.replacement as string)
  }
  return result
}

export function convertCppToC(source: string): string {
  let result = source
  for (const rule of CPP_TO_C_RULES) {
    result = result.replace(rule.pattern, rule.replacement as string)
  }
  return result
}

export function convert(source: string, targetLang: 'c' | 'cpp'): string {
  if (targetLang === 'cpp') return convertCToCpp(source)
  return convertCppToC(source)
}
