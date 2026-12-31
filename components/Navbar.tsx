import Link from "next/link"


function Navbar() {
  return (
    <div className="flex">
      <Link href={"/"} className="px-4">home</Link>
      <Link href={"/blogs"} className="px-4">blog</Link>
      <Link href={"/create-blog"} className="px-4">create</Link>
    </div>
  )
}

export default Navbar