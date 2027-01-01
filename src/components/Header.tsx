type HeaderProps = {
    subtitle: string,
    title: string
}

function Header({subtitle, title} : HeaderProps){
    return(
    <header>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
    )
}

export default Header
