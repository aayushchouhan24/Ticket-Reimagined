import { loadTickets } from './loadTickets'
import './styles.css'

// plays on load and loops; a click replays when idle
let busy = false
const play = () => {
    if (busy) return
    busy = true
    const destroy = loadTickets(document.querySelector('canvas.webgl'))
    setTimeout(() => {
        destroy()
        setTimeout(() => { busy = false }, 2500)
    }, 7000)
}
play()
setInterval(play, 10000)
window.addEventListener('click', play)
