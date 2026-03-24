const sample = () => {
  const counter = document.getElementById('counter')
  let count = 0

  const incrementCount = () => count++
  const updateCounter = () => (counter.textContent = `counter: ${count}`)

  const handleClick = () => {
    incrementCount()
    updateCounter()
  }

  counter.addEventListener('click', handleClick)
}

export default sample
