import './globals.css'
import { Providers } from '../redux/providers'

export const metadata = {
  title: 'Codexa',
  description: 'AI mentor for DSA',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
