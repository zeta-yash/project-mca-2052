import { Sound } from '@/lib/sound'

interface Props {
  moduleName: string
  onConfirm: () => void
  onCancel: () => void
}

export default function ExitCard({ moduleName, onConfirm, onCancel }: Props) {
  function confirm() { Sound.powerDown(); onConfirm() }
  function cancel()  { Sound.click();    onCancel()  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <div className="absolute inset-0 bg-terminal-bg/85" onClick={cancel} />
      <div className="relative z-10 border border-green-neon bg-terminal-bg2 p-8 min-w-[320px] text-center animate-fade-in">
        {/* Corner decorations */}
        <span className="absolute top-1 left-1 font-mono text-[10px] text-green-dim">╔</span>
        <span className="absolute top-1 right-1 font-mono text-[10px] text-green-dim">╗</span>
        <span className="absolute bottom-1 left-1 font-mono text-[10px] text-green-dim">╚</span>
        <span className="absolute bottom-1 right-1 font-mono text-[10px] text-green-dim">╝</span>

        <p className="font-vt text-xl tracking-[3px] text-red-neon mb-2">// TERMINATE MODULE ?</p>
        <p className="font-mono text-[10px] tracking-[2px] text-green-dim mb-3">YOU ARE ABOUT TO EXIT:</p>
        <p className="font-vt text-lg text-green-neon mb-1 tracking-[2px]">{moduleName}.SYS</p>
        <p className="font-mono text-[9px] tracking-[2px] text-green-dim mb-6 leading-relaxed">
          ALL UNSAVED VISUALIZER STATE WILL BE LOST.<br/>
          CONFIRM TERMINATION?
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={confirm}
            className="font-vt text-base tracking-[2px] px-5 py-2 border border-red-800 text-red-neon
              hover:bg-red-neon hover:text-terminal-bg bg-transparent cursor-pointer transition-all"
          >
            [ YES — TERMINATE ]
          </button>
          <button
            onClick={cancel}
            className="font-vt text-base tracking-[2px] px-5 py-2 border border-green-dim text-green-neon
              hover:bg-green-dim bg-transparent cursor-pointer transition-all"
          >
            [ NO — STAY ]
          </button>
        </div>
      </div>
    </div>
  )
}
