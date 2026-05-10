import ownerImg from "./assets/owner.png"
import logoImg from "./assets/logo.png"
import heroImg from "./assets/hero.png"

function App() {
  const movingSweets = [
    "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1603532648955-039310d9ed75?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1605197161470-5d3c8f8f0f8d?q=80&w=1200&auto=format&fit=crop",
  ]

  const specialityItems = [
    {
      title: "Indian Sweets",
      img: "https://images.unsplash.com/photo-1605197161470-5d45f2c9d4b8?q=80&w=1200&auto=format&fit=crop",
    },

    {
      title: "Cakes",
      img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop",
    },

    {
      title: "Bakery",
      img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop",
    },

    {
      title: "Snacks",
      img: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=1200&auto=format&fit=crop",
    },
  ]

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "100vw",
        overflowX: "hidden",
        background: "#f8f1e7",
        fontFamily: "Georgia, serif",
      }}
    >
      {/* NAVBAR */}

      <nav
        style={{
          width: "100%",
          height: "82px",
          background:
            "linear-gradient(to right, #5a0d06, #7b160b, #5a0d06)",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 1000,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "94%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "38px",
              color: "white",
              fontSize: "18px",
              fontWeight: "500",
              flexWrap: "wrap",
            }}
          >
            <span>Home</span>
            <span>About Us</span>
            <span>Sweets</span>
            <span>Bakery</span>
            <span>Cakes</span>
            <span>Snacks</span>
            <span>Gallery</span>

            <a
              href="#contact"
              style={{
                color: "white",
                textDecoration: "none",
              }}
            >
              Contact Us
            </a>
          </div>

          <a
            href="https://wa.me/917707887151"
            target="_blank"
            rel="noreferrer"
            style={{
              textDecoration: "none",
            }}
          >
            <button
              style={{
                background: "#8f1d12",
                color: "white",
                border: "1px solid #f2bc73",
                padding: "14px 24px",
                borderRadius: "12px",
                fontSize: "17px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Order on WhatsApp
            </button>
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}

      <section
        style={{
          width: "100%",
          minHeight: "100vh",
          marginTop: "82px",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* BACKGROUND */}

        <img
          src={heroImg}
          alt="hero"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "blur(2px)",
          }}
        />

        {/* OVERLAY */}

        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            background:
              "linear-gradient(rgba(255,240,220,0.82), rgba(255,240,220,0.82))",
          }}
        />

        {/* TOP CONTENT */}

        <div
          style={{
            position: "relative",
            zIndex: 10,
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
            padding: "40px 50px 0px",
          }}
        >
          {/* LOGO */}

          <div
            style={{
              width: "25%",
              minWidth: "250px",
            }}
          >
            <img
              src={logoImg}
              alt="logo"
              style={{
                width: "100%",
                maxWidth: "260px",
                borderRadius: "20px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
              }}
            />
          </div>

          {/* CENTER TEXT */}

          <div
            style={{
              width: "45%",
              minWidth: "400px",
              textAlign: "center",
            }}
          >
            <h1
              style={{
                fontSize: "clamp(70px, 6vw, 110px)",
                color: "#5c1209",
                marginBottom: "0",
                lineHeight: "1",
              }}
            >
              Aggarwal's
            </h1>

            <h2
              style={{
                fontSize: "clamp(30px, 3vw, 55px)",
                color: "#65140a",
                marginTop: "10px",
                letterSpacing: "2px",
              }}
            >
              SWEETS & BAKERS
            </h2>

            <div
              style={{
                width: "260px",
                height: "2px",
                background: "#c89d5d",
                margin: "20px auto",
              }}
            />

            <h3
              style={{
                fontSize: "42px",
                color: "#6b140c",
                marginBottom: "10px",
              }}
            >
              Since 1997
            </h3>

            <div
              style={{
                width: "90px",
                height: "2px",
                background: "#c89d5d",
                margin: "20px auto",
              }}
            />

            <p
              style={{
                fontSize: "clamp(24px, 2vw, 38px)",
                color: "#5b140a",
                lineHeight: "1.4",
                marginTop: "10px",
              }}
            >
              Tradition of Taste,
              <br />
              Since Generations
            </p>

            <button
              style={{
                marginTop: "15px",
                background: "#97170e",
                color: "white",
                border: "none",
                padding: "18px 40px",
                borderRadius: "12px",
                fontSize: "24px",
                fontWeight: "bold",
                cursor: "pointer",
                boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
              }}
            >
              Explore Our Sweets →
            </button>
          </div>

          {/* OWNER */}

          <div
            style={{
              width: "25%",
              minWidth: "280px",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <img
              src={ownerImg}
              alt="owner"
              style={{
                width: "100%",
                maxWidth: "360px",
                animation: "ownerEntry 3s ease",
              }}
            />
          </div>
        </div>

        {/* MOVING SWEETS */}

        <div
          style={{
            position: "relative",
            zIndex: 15,
            width: "max-content",
            display: "flex",
            gap: "35px",
            alignItems: "center",
            animation: "moveSweets 28s linear infinite",
            padding: "0px 0px 25px 0px",
            left: "-150px",
          }}
        >
          {[...movingSweets, ...movingSweets].map((img, index) => (
            <img
              key={index}
              src={img}
              alt="sweet"
              style={{
                width: "190px",
                height: "190px",
                objectFit: "cover",
                borderRadius: "50%",
                boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
                border: "5px solid rgba(255,255,255,0.5)",
              }}
            />
          ))}
        </div>
      </section>

      {/* SPECIALITIES */}

      <section
        style={{
          width: "100%",
          padding: "70px 40px",
          background: "#f8f1e7",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "50px",
          }}
        >
          <h2
            style={{
              fontSize: "60px",
              color: "#5b140a",
              marginBottom: "10px",
            }}
          >
            Our Specialties
          </h2>

          <p
            style={{
              fontSize: "28px",
              color: "#6b140c",
            }}
          >
            A wide range of sweets and bakery products
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "35px",
            flexWrap: "wrap",
          }}
        >
          {specialityItems.map((item, index) => (
            <div
              key={index}
              style={{
                width: "300px",
                overflow: "hidden",
                borderRadius: "20px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                background: "white",
              }}
            >
              <img
                src={item.img}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "230px",
                  objectFit: "cover",
                }}
              />

              <div
                style={{
                  background:
                    "linear-gradient(to right, #5a0d06, #7a170d)",
                  textAlign: "center",
                  padding: "20px",
                }}
              >
                <h3
                  style={{
                    color: "white",
                    fontSize: "36px",
                    marginBottom: "8px",
                  }}
                >
                  {item.title}
                </h3>

                <button
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "white",
                    fontSize: "22px",
                    cursor: "pointer",
                  }}
                >
                  View All →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}

      <div
        id="contact"
        style={{
          padding: "80px 8%",
          background: "#f8efe4",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "52px",
            color: "#6d0000",
            marginBottom: "50px",
          }}
        >
          Contact Us
        </h2>

        <div
          style={{
            display: "flex",
            gap: "40px",
            flexWrap: "wrap",
            alignItems: "stretch",
            justifyContent: "center",
          }}
        >
          {/* MAP */}

          <div
            style={{
              flex: "1",
              minWidth: "320px",
            }}
          >
            <a
              href="https://www.google.com/maps/place/Aggarwal+Sweets+and+Bakers+%7C+Best+sweet+shop+in+Jalandhar/@31.2875233,75.6435137,17z"
              target="_blank"
              rel="noreferrer"
            >
              <iframe
                src="https://www.google.com/maps?q=Aggarwal+Sweets+and+Bakers+Jalandhar&output=embed"
                width="100%"
                height="420"
                style={{
                  border: "0",
                  borderRadius: "20px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                  cursor: "pointer",
                }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </a>
          </div>

          {/* DETAILS */}

          <div
            style={{
              flex: "1",
              minWidth: "320px",
              background: "white",
              borderRadius: "20px",
              padding: "40px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            }}
          >
            <h3
              style={{
                color: "#6d0000",
                fontSize: "36px",
                marginBottom: "25px",
              }}
            >
              Aggarwal Sweets & Bakers
            </h3>

            <p
              style={{
                fontSize: "20px",
                marginBottom: "20px",
                lineHeight: "1.8",
              }}
            >
              📍 Jalandhar Cantt, Jalandhar, Punjab 144005
            </p>

            <p
              style={{
                fontSize: "20px",
                marginBottom: "20px",
              }}
            >
              📞 +91 77078 87151
            </p>

            <p
              style={{
                fontSize: "20px",
                marginBottom: "20px",
              }}
            >
              ✉️ agrawalsweets@gmail.com
            </p>

            <p
              style={{
                fontSize: "20px",
                marginBottom: "20px",
              }}
            >
              🕒 Open Daily: 8:00 AM – 10:00 PM
            </p>

            <a
              href="https://wa.me/917707887151"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-block",
                marginTop: "20px",
                background: "#7b0000",
                color: "white",
                padding: "16px 30px",
                borderRadius: "12px",
                textDecoration: "none",
                fontSize: "20px",
                fontWeight: "bold",
              }}
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* FOOTER */}

      <footer
        style={{
          background: "#4b1208",
          color: "white",
          textAlign: "center",
          padding: "35px",
          fontSize: "20px",
        }}
      >
        © 2026 Aggarwal's Sweets & Bakers • Deep Nagar, Jalandhar
      </footer>

      {/* CSS */}

      <style>
        {`
          html {
            scroll-behavior: smooth;
          }

          html, body, #root {
            margin: 0;
            padding: 0;
            overflow-x: hidden;
            width: 100%;
            background: #f8f1e7;
          }

          * {
            box-sizing: border-box;
          }

          @keyframes ownerEntry {
            0% {
              opacity: 0;
              transform: translateX(400px);
            }

            100% {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes moveSweets {
            0% {
              transform: translateX(0);
            }

            100% {
              transform: translateX(-50%);
            }
          }
        `}
      </style>
    </div>
  )
}

export default App