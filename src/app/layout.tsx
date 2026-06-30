export default function RootLayout({children}:{children:React.ReactNode}){
    return(
        <html>
            <head>
                <title>Next.js App</title>
            </head>
            <body>
                {children}
            </body>
        </html>
    )
}