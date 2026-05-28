export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-4">
      <div className="container text-center">
        
        <h5>🩸 BloodDonation Network</h5>
        <p className="mb-1">
          An initiative by Emotion Foundation
        </p>

        <small>
          © {new Date().getFullYear()} All Rights Reserved
        </small>

      </div>
    </footer>
  );
}