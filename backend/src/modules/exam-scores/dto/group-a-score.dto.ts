export class GroupAScoreDto {
  sbd: string
  toan: number | null
  vat_li: number | null
  hoa_hoc: number | null

  constructor(partial: Partial<GroupAScoreDto>) {
    Object.assign(this, {
      sbd: partial.sbd,
      toan: partial.toan,
      vat_li: partial.vat_li,
      hoa_hoc: partial.hoa_hoc
    })
  }
}
