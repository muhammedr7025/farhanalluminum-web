export default function Map() {
  return (
    <section className="py-12">
      <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg">
        <iframe
          width="100%"
          height="100%"
          frameBorder="0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d66737.7302322325!2d76.83305562058118!3d8.587585612933667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bf77143d5ac1%3A0xd7ac8a8db551dda5!2sFarhan%20Aluminium%20Glass%20Hardware!5e1!3m2!1sen!2sin!4v1762945143031!5m2!1sen!2sin"
          title="Farhan Aluminium Glass Hardware Location"
        />
      </div>
      <p className="text-center text-gray-600 mt-4 text-sm">
        S square, PO, nr. Sainik School, Chanaikonam, Chanthavila, Kerala 695585
      </p>
    </section>
  )
}
