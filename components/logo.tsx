import Image from 'next/image'

export function Logo() {
  return (
    <span className="flex items-center gap-2 font-heading leading-none">
      <Image src="/images/logo-pf.png" alt="" width={327} height={399} className="h-9 w-auto" priority />
      <span className="flex flex-col">
        <span className="text-lg font-bold tracking-tight">
          PE<span className="normal-case">y</span>FA
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] opacity-70">Maquinarias</span>
      </span>
    </span>
  )
}
