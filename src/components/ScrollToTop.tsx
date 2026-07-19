import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// react-router 是 SPA 導覽，換頁不會像瀏覽器原生換頁一樣自動回到頂端，要自己處理。
export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
