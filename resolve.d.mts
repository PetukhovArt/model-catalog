export const families: Record<string, {tier:string, host:string, id:string, input:number, output:number, vision:boolean}>
export function familyOf(id:string): string | undefined
export function catalog(host:string): (tier:string, effort:string, vision?:boolean) => string | undefined
