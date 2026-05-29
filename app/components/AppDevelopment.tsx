"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import "./AppDevelopment.css";

const AppDevelopment = () => {
  const [expandedSections, setExpandedSections] = useState({
    android: false,
    ios: false,
    hybrid: false,
    blockchain: false,
  });

  const [hybridTab, setHybridTab] = useState("flutter");

  const toggleReadMore = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  useEffect(() => {
    const sections = document.querySelectorAll(".app-dev-block");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="app-development-section">
      <div className="container app-dev-container">
        {/* =====================================================
            SECTION 1: Android Application Development
            Layout: Image LEFT — Text RIGHT
            BG: Hybrid&Androidbg.svg (behind image, left side)
            ===================================================== */}
        <div className="app-dev-block android-block" id="android-development">
          <div className="row align-items-center gx-6">
            {/* Image Column */}
            <div className="col-lg-5 order-lg-1 order-2">
              <div className="app-dev-image image-with-bg">
                <img
                  src="/Bg_images/Hybrid&Androidbg.svg"
                  alt=""
                  className="section-bg-img section-bg-left"
                  aria-hidden="true"
                />
                <Image
                  src="/Android.svg"
                  alt="Android Application Development"
                  width={420}
                  height={500}
                  className="section-image"
                  unoptimized
                  priority
                />
              </div>
            </div>

            {/* Text Column */}
            <div className="col-lg-7 order-lg-2 order-1">
              <div className="app-dev-content">
                <h2 className="app-dev-title">
                  Android Application Development
                </h2>
                <div className="app-dev-desc">
                  <p>
                    Mobile app development is integral to the modern business
                    landscape, revolutionizing how businesses engage with their
                    customers. As a premier mobile app development company in
                    Chennai, TZI specializes in creating bespoke Android
                    applications tailored to your business needs.
                  </p>

                  {expandedSections.android && (
                    <div className="expanded-content">
                      <p>
                        Android apps provide a seamless and accessible way for
                        customers to interact with your brand, offering
                        convenience, efficiency, and real-time connectivity. Our
                        expertise ensures that your app stands out in the
                        crowded digital marketplace, providing unmatched value
                        to users.
                      </p>
                      <p>
                        Looking to reach more Android users? Our experienced
                        Android app developer in Chennai builds high-quality,
                        user-friendly apps that help your business grow. Partner
                        with a trusted Android development company in Chennai to
                        turn your ideas into reality. We ensure:
                      </p>
                      <ul>
                        <li>Fast-loading, high-performance apps</li>
                        <li>Secure and scalable architecture</li>
                        <li>Seamless UI/UX for better user experience</li>
                      </ul>
                    </div>
                  )}
                </div>

                <button
                  className="app-dev-btn"
                  onClick={() => toggleReadMore("android")}
                  id="android-read-more"
                >
                  {expandedSections.android ? "Read less" : "Read more"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            SECTION 2: iOS Application Development
            Layout: Text LEFT — Image RIGHT
            BG: Ios&Blockchainbg.svg (behind image, right side)
            ===================================================== */}
        <div className="app-dev-block ios-block" id="ios-development">
          <div className="row align-items-center gx-3">
            {/* Text Column */}
            <div className="col-lg-7">
              <div className="app-dev-content">
                <h2 className="app-dev-title">
                  IOS Application Development
                </h2>
                <div className="app-dev-desc">
                  <p>
                    As a leading mobile app development agency in Chennai, TZI
                    delivers a comprehensive range of professional and
                    in-demand iOS application development services. Our team of
                    dedicated developers, with vast industry-specific
                    experience, employs an agile approach to design and deliver
                    high-end solutions.
                  </p>

                  {expandedSections.ios && (
                    <div className="expanded-content">
                      <p>
                        Whether it&apos;s a sleek user interface or robust
                        back-end architecture, our iOS apps are crafted to meet
                        the exacting standards of the Apple ecosystem while
                        ensuring a delightful user experience.
                      </p>
                      <p>
                        iPhone users expect seamless, high-end
                        experiences—and our iOS app development company in
                        Chennai is here to deliver exactly that. With expertise
                        in Swift and Objective-C, we offer top-notch iOS app
                        development in Chennai, creating:
                      </p>
                      <ul>
                        <li>High-performance iPhone and iPad apps</li>
                        <li>
                          Intuitive UI/UX following Apple&apos;s design
                          guidelines
                        </li>
                        <li>
                          Secure, scalable, and future-ready applications
                        </li>
                      </ul>
                    </div>
                  )}
                </div>

                <button
                  className="app-dev-btn"
                  onClick={() => toggleReadMore("ios")}
                  id="ios-read-more"
                >
                  {expandedSections.ios ? "Read less" : "Read more"}
                </button>
              </div>
            </div>

            {/* Image Column */}
            <div className="col-lg-5">
              <div className="app-dev-image image-with-bg">
                <img
                  src="/Bg_images/Ios&Blockchainbg.svg"
                  alt=""
                  className="section-bg-img section-bg-right"
                  aria-hidden="true"
                />
                <Image
                  src="/IOS.svg"
                  alt="iOS Application Development"
                  width={310}
                  height={392}
                  className="section-image"
                  style={{ height: 'auto' }}
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            SECTION 3: Hybrid Application Development
            Layout: Image LEFT — Text RIGHT
            BG: Hybrid&Androidbg.svg (behind image, left side)
            Includes Flutter / React Native toggle
            ===================================================== */}
        <div className="app-dev-block hybrid-block" id="hybrid-development">
          <div className="row align-items-center gx-3">
            {/* Image Column — LEFT */}
            <div className="col-lg-5 order-lg-1 order-2">
              <div className="app-dev-image image-with-bg">
                <img
                  src="/Bg_images/Hybrid&Androidbg.svg"
                  alt=""
                  className="section-bg-img section-bg-left"
                  aria-hidden="true"
                />
                <Image
                  src="/hybrid.svg"
                  alt="Hybrid Application Development"
                  width={423}
                  height={490}
                  className="section-image"
                  style={{ height: 'auto' }}
                  unoptimized
                />
              </div>
            </div>

            {/* Text Column — RIGHT */}
            <div className="col-lg-7 order-lg-2 order-1">
              <div className="app-dev-content">
                <h2 className="app-dev-title">
                  Hybrid Application Development
                </h2>
                <div className="app-dev-desc">
                  <p>
                    In today&apos;s fast-paced digital world, businesses are
                    increasingly leaning toward hybrid applications that work
                    seamlessly across multiple platforms. As a trusted mobile
                    application development company in Chennai, TZI leverages
                    the power of frameworks like Flutter and React Native to
                    build cross-platform apps that combine functionality with
                    cost efficiency.
                  </p>

                  {expandedSections.hybrid && (
                    <div className="expanded-content">
                      <p>
                        Hybrid &amp; Cross-Platform App Development — Need an
                        app for both Android and iOS at a lower cost? Our
                        Flutter and React Native app development services in
                        Chennai provide:
                      </p>
                      <ul>
                        <li>Faster development and reduced costs</li>
                        <li>Single codebase for Android &amp; iOS</li>
                        <li>A native-like experience on both platforms</li>
                      </ul>
                      <p>
                        Hybrid apps are great for startups and businesses
                        looking for a cost-effective yet scalable solution.
                      </p>

                      {/* Flutter / React Native Toggle */}
                      <div className="hybrid-toggle-wrapper">
                        <div className="hybrid-toggle">
                          <button
                            className={`hybrid-toggle-btn ${
                              hybridTab === "flutter" ? "active" : ""
                            }`}
                            onClick={() => setHybridTab("flutter")}
                            id="flutter-tab"
                          >
                            FLUTTER
                          </button>
                          <button
                            className={`hybrid-toggle-btn ${
                              hybridTab === "reactnative" ? "active" : ""
                            }`}
                            onClick={() => setHybridTab("reactnative")}
                            id="reactnative-tab"
                          >
                            REACT NATIVE
                          </button>
                        </div>

                        <div className="hybrid-tab-content" key={hybridTab}>
                          {hybridTab === "flutter" ? (
                            <p>
                              Flutter is a versatile framework for
                              cross-platform mobile application development in
                              Chennai. By using a single codebase, Flutter
                              enables developers to create visually stunning
                              and high-performance apps for both Android and
                              iOS platforms. TZI harnesses the power of Flutter
                              to ensure your app delivers a native-like
                              experience while reducing development time and
                              costs.
                            </p>
                          ) : (
                            <p>
                              React Native is another powerful framework for
                              building cross-platform mobile apps. As a
                              renowned mobile app development company in
                              Chennai, TZI utilizes React Native to deliver
                              apps with a consistent and engaging user
                              experience. With React Native, our developers
                              create apps that are not only feature-rich but
                              also highly scalable and easy to maintain.
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  className="app-dev-btn"
                  onClick={() => toggleReadMore("hybrid")}
                  id="hybrid-read-more"
                >
                  {expandedSections.hybrid ? "Read less" : "Read more"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            SECTION 4: Blockchain App Development
            Layout: Text LEFT — Image RIGHT
            BG: Ios&Blockchainbg.svg (behind image, right side)
            ===================================================== */}
        <div
          className="app-dev-block blockchain-block"
          id="blockchain-development"
        >
          <div className="row align-items-center gx-3">
            {/* Text Column */}
            <div className="col-lg-7">
              <div className="app-dev-content">
                <h2 className="app-dev-title">Blockchain App Development</h2>
                <div className="app-dev-desc">
                  <p>
                    Enhance your mobile solutions with the power of blockchain.
                    Techzarinfo provides its clients advanced Blockchain App
                    Development Services which enable them to create secure
                    mobile solutions with transparent and efficient operations.
                  </p>

                  {expandedSections.blockchain && (
                    <div className="expanded-content">
                      <p>
                        Planning to enter the crypto space? We&apos;re also a
                        reliable cryptocurrency exchange development company,
                        delivering secure, scalable trading platforms with
                        advanced features and real-time performance.
                      </p>
                      <p>
                        By integrating blockchain with mobile apps, we help
                        businesses stay ahead in a fast-evolving digital world.
                        Partner with Techzarinfo to future-proof your mobile
                        app ecosystem.
                      </p>
                    </div>
                  )}
                </div>

                <button
                  className="app-dev-btn"
                  onClick={() => toggleReadMore("blockchain")}
                  id="blockchain-read-more"
                >
                  {expandedSections.blockchain ? "Read less" : "Read more"}
                </button>
              </div>
            </div>

            {/* Image Column */}
            <div className="col-lg-5">
              <div className="app-dev-image image-with-bg">
                <img
                  src="/Bg_images/Ios&Blockchainbg.svg"
                  alt=""
                  className="section-bg-img section-bg-right"
                  aria-hidden="true"
                />
                <Image
                  src="/Blockchain.svg"
                  alt="Blockchain App Development"
                  width={456}
                  height={501}
                  className="section-image"
                  style={{ height: 'auto' }}
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDevelopment;
