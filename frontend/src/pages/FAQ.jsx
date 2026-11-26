const FAQS = [
    { q: '1. How can I book a bus ticket?', a: 'Go to the Bookings section, enter your journey details, and submit to receive your QR ticket.' },
    { q: '2. What payment methods are accepted?', a: 'We accept credit cards, debit cards, UPI payments, and net banking.' },
    { q: '3. Can I change my booking after payment?', a: 'Yes, you can modify your booking within 24 hours of scheduled departure.' },
    { q: '4. How do I apply for a bus pass?', a: 'Go to the Passes section, select your pass type (monthly, yearly, etc.), and complete payment.' },
    { q: '5. What should I do if I face a payment failure?', a: 'Verify your payment details and try again, or contact support with your transaction ID.' },
    { q: '6. How can I contact customer support?', a: 'Email support@busticketapp.com or call 1800-123-4567 (24/7).' }
]

export default function FAQ() {
    return (
        <div className="max-w-3xl mx-auto p-6 space-y-4">
            <h1 className="text-3xl font-bold text-center mb-6">Frequently Asked Questions</h1>
            {FAQS.map((item, idx) => (
                <div key={idx} className="collapse collapse-arrow bg-base-200">
                    <input type="radio" name="faq-accordion" defaultChecked={idx === 0} />
                    <div className="collapse-title font-semibold">{item.q}</div>
                    <div className="collapse-content text-sm"><p>{item.a}</p></div>
                </div>
            ))}
        </div>
    )
}