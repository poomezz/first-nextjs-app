import Link from "next/link"
export default function BlogPostPage() {
    return (
      <div className="p-8">
        <h1 className="text-3xl font-bold">โพสต์บทความ</h1>
        <p className="mt-4">
          ยินดีต้อนรับสู่หน้า Blog Post
        </p>
        <Link href="/blog" className="text-blue-300">ย้อนกลับ</Link>
      </div>
    )
}