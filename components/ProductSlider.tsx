// TESMY packs sliding across the frame, two rows moving in opposite directions.
const packs = ["01_classic_salted_chips.jpg","02_masala_chips.jpg","03_tangy_tomato_chips.jpg","04_cheese_balls.jpg","05_masala_corn_curls.jpg","06_tomato_rings.jpg","07_crispy_wheels.jpg","08_masala_popcorn.jpg","09_aloo_bhujia.jpg","10_bikaneri_bhujia.jpg","11_navratan_mixture.jpg","12_bengali_jhal_chanachur.jpg","13_moong_dal.jpg","14_masala_chana_dal.jpg","15_masala_peanuts.jpg","16_mini_mathri.jpg","17_namak_para.jpg","18_roasted_chana.jpg","19_classic_salted_makhana.jpg","20_chatpata_masala_makhana.jpg","21_peri_peri_makhana.jpg","22_roasted_poha_mixture.jpg",];

export default function ProductSlider({ className }: { className?: string }) {
  const rows = [packs.slice(0, 11), packs.slice(11)];
  return (
    <div className={`product-slider${className ? ` ${className}` : ""}`} role="img" aria-label="TESMY snack packs">
      {rows.map((row, r) => (
        <div key={r} className={`product-slider__row${r ? " product-slider__row--rev" : ""}`}>
          {[...row, ...row].map((f, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={`/images/tesmy/products/${f}`} alt="" loading="lazy" width={300} height={300} />
          ))}
        </div>
      ))}
    </div>
  );
}
