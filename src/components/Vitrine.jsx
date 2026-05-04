import { useState, useEffect } from 'react'
import style from './Vitrine.module.css'

export default function Vitrine() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    let isMounted = true

    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(data => {
        if (!isMounted) return
        setProdutos(data.products || [])
        setCarregando(false)
      })
      .catch(error => {
        console.error('Erro ao buscar produtos:', error)
        if (isMounted) {
          setProdutos([])
          setCarregando(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  if (carregando) {
    return (
      <div className={style.loaderContainer}>
        <div className={style.spinner}></div>
        <p>Buscando produtos selecionados...</p>
      </div>
    )
  }

  return (
    <main className={style.main}>
      <header className={style.header}>
        <span className={style.subtitle}>Tendências 2026</span>
        <h1 className={style.tituloMain}>Coleção Premium</h1>
        <div className={style.linha}></div>
      </header>

      <section className={style.grid}>
        {produtos.map(item => (
          <div key={item.id} className={style.card}>
            <div className={style.imageWrapper}>
              <img src={item.thumbnail} alt={item.title} className={style.foto} />
              <span className={style.category}>{item.category}</span>
            </div>

            <div className={style.info}>
              <h3 className={style.produtoNome}>{item.title}</h3>
              <div className={style.footerCard}>
                <div className={style.precoContainer}>
                  <span className={style.cifra}>R$</span>
                  <span className={style.valor}>{item.price}</span>
                </div>
                <button className={style.botao}>Adicionar</button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  )
}