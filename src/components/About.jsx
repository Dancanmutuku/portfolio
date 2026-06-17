export default function About() {
  return (
    <section id="about">
      <div className="container">
        <p className="section-label">About</p>
        <h2 className="section-title">Who I Am</h2>

        <div className="about-grid">
          <div className="about-photo fade-in">
            <div className="about-photo-frame">
              <img src="/dancan-photo.jpeg" alt="Dancan Mbuvi Mutuku" />
            </div>
            <div className="about-photo-caption">
              KCA University, 2024<br />Diploma in Information Technology
            </div>
          </div>

          <div className="about-text fade-in">
            <p>
              I'm a motivated IT professional with hands-on experience across enterprise infrastructure,
              systems administration, networking, and end-user support — operating across
              <strong> Kenya, Uganda, and Tanzania</strong> with Dairyland East Africa Limited.
            </p>
            <p>
              On the systems side I work with <strong>Windows Server, Active Directory, Proxmox VE, and Debian/Linux</strong>,
              keeping services available and environments secure. On the network side I design
              and maintain <strong>WireGuard VPN tunnels, Sophos firewall rules, VLANs,</strong> and
              monitor everything with SolarWinds and Wireshark.
            </p>
            <p>
              I'm equally comfortable writing code — from <strong>Django APIs and React dashboards</strong> to
              Bash automation scripts that cut manual workload. I also deploy and maintain
              <strong> MCP servers</strong> that bring AI-assisted workflows into enterprise IT environments.
            </p>
            <p>
              Currently completing a <strong>BSc. in Information Technology at KCA University</strong>,
              building on a Diploma in IT completed in 2024.
            </p>

            <div className="about-meta">
              <div className="meta-card">
                <div className="meta-card-title">Current Position</div>
                <div className="meta-card-value">
                  IT Support Technician — Dairyland East Africa Ltd
                </div>
              </div>

              <div className="meta-card">
                <div className="meta-card-title">Location</div>
                <div className="meta-card-value">Nairobi, Kenya</div>
              </div>

              <div className="meta-card">
                <div className="meta-card-title">Contact</div>
                <div className="meta-card-value">
                  <a href="mailto:mutukudancan6@gmail.com">mutukudancan6@gmail.com</a><br />
                  <a href="tel:+254726263888">+254 726 263 888</a><br />
                  <a href="https://github.com/Dancanmutuku" target="_blank" rel="noopener noreferrer">github.com/Dancanmutuku</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
