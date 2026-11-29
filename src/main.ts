import '@fontsource/italiana'
import '@fontsource/instrument-serif'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource/hanken-grotesk/400.css'
import '@fontsource/hanken-grotesk/500.css'
import '@fontsource/hanken-grotesk/600.css'
import '@fontsource/dm-mono/400.css'
import '@fontsource/dm-mono/500.css'

import './styles/main.scss'

import { renderHeader } from './components/header'
import { renderFooter, startClocks } from './components/footer'
import { renderBackground } from './components/background'

if (document.body.classList.contains('v2')) renderBackground()
renderHeader()
renderFooter()
startClocks()
