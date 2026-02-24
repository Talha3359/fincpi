'use client'

export default function NewsletterForm() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Newsletter submission logic (frontend only)
  }

  return (
    <div className="max-w-md">
      <h3 className="text-white font-semibold mb-2">Stay Updated</h3>
      <p className="text-sm text-gray-400 mb-4">
        Subscribe to our newsletter for the latest market insights and index updates.
      </p>
      <form className="flex gap-2" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
        <button type="submit" className="btn-primary">
          Subscribe
        </button>
      </form>
    </div>
  )
}
