import React, { useState } from 'react'

const useLoopSlider = (total) => {
  const [current, setCurrent] = useState(0)


  const goNext = () => setCurrent((prev) => (prev + 1) % total)
  const goPrev = () => setCurrent((prev) => ((prev - 1 + total)) % total)

  const getOffset = (index) => {
    let offset = (index - current + total) % total
    if (offset > total / 2) offset -= total

    return offset

  }

  return { current, getOffset, goNext, goPrev, setCurrent }
}

export default useLoopSlider