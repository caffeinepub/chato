import ChatbotWidget from "@/components/ChatbotWidget";
import { Button } from "@/components/ui/button";
import {
  Award,
  ChevronDown,
  FlaskConical,
  Globe,
  Leaf,
  Package,
  Shield,
} from "lucide-react";
import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.65,
      ease: [0.22, 0.61, 0.36, 1] as [number, number, number, number],
    },
  }),
};

const services = [
  {
    icon: Package,
    title: "Wholesale supply",
    description:
      "Stable, long-term supply of certified organic matcha and green tea to businesses worldwide. We ship to North America, Europe, Asia, Oceania, and Africa. Minimum order quantity from one carton (20 kg).",
    detail:
      "From 20 kg · global logistics support · import documentation provided",
    image: "https://chato.co.jp/wp-content/uploads/2023/06/service_01.jpg",
  },
  {
    icon: FlaskConical,
    title: "OEM production",
    description:
      "End-to-end support from raw material sourcing and blending through to finished product manufacture. We work with you to create your original brand — including custom packaging in 50g–1 kg pouches or 30–80g tins.",
    detail:
      "Custom packaging · original brand creation · MOQ varies by specification",
    image: "https://chato.co.jp/wp-content/uploads/2023/06/service_02.jpg",
  },
  {
    icon: Globe,
    title: "Research & development",
    description:
      "New product development designed for global markets. We bring unique product concepts from the farm itself, working closely with clients to meet exact quality targets and consumer preferences.",
    detail:
      "Farm-origin design · fully customised specification · global market focus",
    image: "https://chato.co.jp/wp-content/uploads/2023/06/service_03.jpg",
  },
];

const qualityPillars = [
  {
    icon: Leaf,
    title: "Full traceability",
    description:
      "Every lot is traceable from soil management and cultivation through to processing and export. We maintain records at each step so our clients can verify the provenance of every shipment.",
  },
  {
    icon: Award,
    title: "Global certifications",
    description:
      "Certified to FSSC22000 food safety standard. Organic certifications include USDA/NOP (United States) and Organic JAS (Japan). Our documentation supports smooth import compliance in major markets.",
  },
  {
    icon: Shield,
    title: "Soil-to-cup control",
    description:
      "As a vertically integrated producer, we manage every stage: soil preparation, cultivation, harvest, processing, quality analysis, and export. There are no intermediaries between the farm and you.",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ===== HEADER ===== */}
      <header className="fixed top-0 inset-x-0 z-40 bg-background/90 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <img
              src="https://chato.co.jp/wp-content/themes/chato/img/other/site-logo.svg"
              alt="Chato Co., Ltd."
              className="h-7 w-auto"
            />
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: "Services", href: "#services" },
              { label: "Quality", href: "#quality" },
              { label: "Producers", href: "#company" },
              { label: "Company", href: "#company" },
              { label: "Contact", href: "https://chato.co.jp/contact" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                data-ocid={`nav.${item.label.toLowerCase()}.link`}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="https://chato.co.jp"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="nav.store.primary_button"
          >
            <Button
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-body text-xs tracking-wide px-5"
            >
              Visit our store
            </Button>
          </a>
        </div>
      </header>

      <main>
        {/* ===== HERO ===== */}
        <section className="relative min-h-[100vh] flex items-center overflow-hidden pt-16">
          <div className="absolute inset-0">
            <img
              src="https://chato.co.jp/wp-content/uploads/2024/01/sp_fv.jpg"
              alt="Chato matcha"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
          </div>

          <div className="relative max-w-6xl mx-auto px-6 py-32">
            <div className="max-w-lg">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="section-label mb-5"
              >
                Chato Co., Ltd. — Japan
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="font-display text-5xl md:text-6xl text-foreground leading-[1.1] mb-6"
              >
                organic matcha,
                <br />
                from farm to the world
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22 }}
                className="text-muted-foreground text-base leading-relaxed mb-8 max-w-md font-body"
              >
                From soil management and cultivation to production, quality
                analysis, and export — Chato controls every step of the supply
                chain to bring genuine Japanese matcha to partners and consumers
                around the world.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="flex flex-wrap items-center gap-4"
              >
                <Button
                  data-ocid="hero.primary_button"
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-body text-sm px-7"
                  onClick={() =>
                    document
                      .getElementById("services")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Explore our services
                </Button>
                <a
                  href="https://chato.co.jp/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="hero.secondary_button"
                  className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
                >
                  Request a sample
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="flex items-center gap-8 mt-14 pt-8 border-t border-border/50"
              >
                {[
                  { value: "500+", label: "customers" },
                  { value: "15+", label: "countries" },
                  { value: "100%", label: "organic" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-xs font-body text-muted-foreground mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-muted-foreground"
            animate={{ y: [0, 5, 0] }}
            transition={{
              duration: 2.2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </section>

        {/* ===== SERVICES ===== */}
        <section id="services" className="py-28 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={0}
              variants={fadeUp}
              className="mb-16"
            >
              <p className="section-label">Services</p>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
                How we work with you
              </h2>
              <p className="text-muted-foreground text-base font-body max-w-xl leading-relaxed">
                Whether you are sourcing organic matcha for distribution,
                developing your own brand, or creating a new product for a
                specific market — we are here to support you from first
                conversation to final shipment.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.map((service, i) => (
                <motion.div
                  key={service.title}
                  data-ocid={`services.item.${i + 1}`}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  custom={i}
                  variants={fadeUp}
                  className="bg-card border border-border shadow-card hover:shadow-card-hover transition-shadow overflow-hidden"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-8">
                    <div className="w-10 h-10 flex items-center justify-center bg-accent mb-6">
                      <service.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-display text-xl text-foreground mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm font-body leading-relaxed mb-5">
                      {service.description}
                    </p>
                    <p className="text-xs font-body text-primary/80 border-t border-border pt-4 leading-relaxed">
                      {service.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              variants={fadeUp}
              className="mt-10"
            >
              <a
                href="https://chato.co.jp/contact"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="services.contact.link"
                className="inline-flex items-center gap-2 text-sm font-body text-primary hover:text-primary/80 transition-colors underline underline-offset-4"
              >
                Enquire about our services
              </a>
            </motion.div>
          </div>
        </section>

        {/* ===== CONSUMER / B2C ===== */}
        <section id="matcha" className="py-28 px-6 bg-accent/20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                custom={0}
                variants={fadeUp}
              >
                <p className="section-label">For individuals</p>
                <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6 leading-tight">
                  matcha for everyday life
                </h2>
                <p className="text-muted-foreground font-body text-base leading-relaxed mb-4">
                  Chato matcha is not reserved for ceremony. It is something to
                  be enjoyed each morning, quietly — with a bowl, some warm
                  water, and a few minutes to yourself.
                </p>
                <p className="text-muted-foreground font-body text-base leading-relaxed mb-8">
                  We offer ceremonial-grade matcha grown and stone-ground in
                  Japan, available for individual purchase through our online
                  store. The same quality we supply to businesses worldwide, now
                  accessible to you at home.
                </p>
                <a
                  href="https://chato.co.jp"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="matcha.shop.primary_button"
                >
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-body text-sm px-7">
                    Shop online
                  </Button>
                </a>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                custom={1}
                variants={fadeUp}
                className="relative"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="https://chato.co.jp/wp-content/uploads/2023/06/service_04.jpg"
                    alt="Chato matcha products"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===== QUALITY ===== */}
        <section id="quality" className="py-28 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={0}
              variants={fadeUp}
              className="mb-16"
            >
              <p className="section-label">Quality</p>
              <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
                Built on traceability
              </h2>
              <p className="text-muted-foreground font-body text-base max-w-xl leading-relaxed">
                Our quality system covers the entire production cycle — from
                soil preparation to the moment a shipment leaves Japan. Every
                lot is documented, analysed, and certified before export.
              </p>
            </motion.div>

            {/* Quality photo gallery */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              custom={0}
              variants={fadeUp}
              className="grid grid-cols-3 gap-3 mb-16"
            >
              <div className="col-span-2 aspect-[4/3] overflow-hidden">
                <img
                  src="https://chato.co.jp/wp-content/uploads/2023/06/ph_05.jpg"
                  alt="Chato quality"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex-1 overflow-hidden">
                  <img
                    src="https://chato.co.jp/wp-content/uploads/2023/06/ph_03.jpg"
                    alt="Chato tea processing"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 overflow-hidden">
                  <img
                    src="https://chato.co.jp/wp-content/uploads/2023/06/ph_04.jpg"
                    alt="Chato tea fields"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              {qualityPillars.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  data-ocid={`quality.item.${i + 1}`}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  custom={i}
                  variants={fadeUp}
                  className="border border-border p-8"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-accent mb-6">
                    <pillar.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display text-xl text-foreground mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-body leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              variants={fadeUp}
              className="border border-border p-8 bg-card flex flex-wrap gap-10 items-center justify-between"
            >
              <div>
                <p className="section-label mb-2">Certifications</p>
                <p className="font-body text-sm text-muted-foreground">
                  Our products carry internationally recognised certification.
                </p>
              </div>
              <div className="flex flex-wrap gap-6">
                {["FSSC22000", "USDA/NOP Organic", "Organic JAS"].map(
                  (cert) => (
                    <div
                      key={cert}
                      className="border border-border px-5 py-2.5"
                    >
                      <p className="text-sm font-body text-foreground font-medium">
                        {cert}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ===== COMPANY ===== */}
        <section id="company" className="py-28 px-6 bg-accent/20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                custom={1}
                variants={fadeUp}
                className="order-2 lg:order-1"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src="https://chato.co.jp/wp-content/uploads/2023/06/company_01.jpg"
                      alt="Chato message"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[3/4] overflow-hidden mt-8">
                    <img
                      src="https://chato.co.jp/wp-content/uploads/2023/07/producer_tmb.jpg"
                      alt="Chato producers"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                custom={0}
                variants={fadeUp}
                className="order-1 lg:order-2"
              >
                <p className="section-label">Company</p>
                <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6 leading-tight">
                  Chato Co., Ltd.
                </h2>
                <p className="text-muted-foreground font-body text-sm font-medium mb-2">
                  Grower · Manufacturer · Creator
                </p>
                <div className="space-y-4 text-muted-foreground font-body text-base leading-relaxed">
                  <p>
                    Chato is a vertically integrated Japanese tea company. We
                    grow, process, and export organic matcha — managing the
                    supply chain from the soil to the final product without
                    intermediaries.
                  </p>
                  <p>
                    Our mission is to build a new model for Japanese tea — one
                    that returns fair value to the farmers who grow it, while
                    making the quality of Japanese matcha accessible to
                    businesses and individuals around the world.
                  </p>
                  <p>
                    Today, we work with more than 500 customers across 15
                    countries, supplying organic matcha that meets the import
                    requirements of North America, Europe, and Asia.
                  </p>
                </div>
                <div className="mt-8 flex gap-4">
                  <a
                    href="https://chato.co.jp"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid="company.website.link"
                    className="text-sm font-body text-primary hover:text-primary/80 transition-colors underline underline-offset-4"
                  >
                    chato.co.jp
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===== CTA STRIP ===== */}
        <section className="py-20 px-6 bg-primary">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              variants={fadeUp}
              className="font-display text-3xl md:text-4xl text-primary-foreground mb-4"
            >
              Ready to start a conversation?
            </motion.h2>
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              variants={fadeUp}
              className="text-primary-foreground/80 font-body text-base mb-8"
            >
              Whether you have a wholesale enquiry, an OEM project in mind, or
              simply want to know more about what we do — we are happy to hear
              from you.
            </motion.p>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2}
              variants={fadeUp}
              className="flex flex-wrap justify-center gap-4"
            >
              <a
                href="https://chato.co.jp/contact"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="cta.contact.primary_button"
              >
                <Button
                  size="lg"
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-body text-sm px-8"
                >
                  Get in touch
                </Button>
              </a>
              <a href="#services" data-ocid="cta.services.secondary_button">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 font-body text-sm px-8"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("services")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  View our services
                </Button>
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="bg-foreground text-background py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-background/10">
            <div className="md:col-span-2">
              <img
                src="https://chato.co.jp/wp-content/themes/chato/img/other/site-logo.svg"
                alt="Chato Co., Ltd."
                className="h-7 w-auto mb-4 brightness-0 invert"
              />
              <p className="text-background/60 font-body text-sm leading-relaxed max-w-xs">
                Organic matcha grower, manufacturer, and exporter. Vertically
                integrated from Japanese farm to global market.
              </p>
              <a
                href="https://chato.co.jp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/50 font-body text-xs mt-4 inline-block hover:text-background/70 transition-colors"
              >
                chato.co.jp
              </a>
            </div>
            <div>
              <p className="font-body font-medium text-sm text-background/80 mb-4">
                Company
              </p>
              <ul className="space-y-2.5">
                {[
                  { label: "Services", href: "#services" },
                  { label: "Quality", href: "#quality" },
                  { label: "Producers", href: "#company" },
                  { label: "Company", href: "#company" },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-background/60 hover:text-background font-body text-sm transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-body font-medium text-sm text-background/80 mb-4">
                Contact
              </p>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="https://chato.co.jp/contact"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-background/60 hover:text-background font-body text-sm transition-colors"
                  >
                    Request a sample
                  </a>
                </li>
                <li>
                  <a
                    href="https://chato.co.jp/contact"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-background/60 hover:text-background font-body text-sm transition-colors"
                  >
                    Wholesale enquiry
                  </a>
                </li>
                <li>
                  <a
                    href="https://chato.co.jp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-background/60 hover:text-background font-body text-sm transition-colors"
                  >
                    Visit our store
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/40 font-body text-sm">
              © 2023 Chato Co., Ltd. All rights reserved.
            </p>
            <p className="text-background/40 font-body text-sm">
              Built with care using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-background/70 transition-colors underline underline-offset-2"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* ===== CHATBOT ===== */}
      <ChatbotWidget />
    </div>
  );
}
