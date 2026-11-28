"use client";

import { useState } from "react";
import BansosSimulation from "./BansosSimulation";

export default function HeroSection() {
  const [showVerifikasi, setShowVerifikasi] = useState(false);

  return (
    <section className="min-h-screen bg-black flex flex-col items-center">
      {/* Header merah muda seperti gambar */}
      <div className="w-full bg-[#e91e8c] py-3 text-center">
        <h1 className="text-white font-black text-lg sm:text-xl tracking-widest uppercase">
          VIDEO LENGKAP TELEGRAM
        </h1>
      </div>

      {/* Thumbnail utama besar */}
      <div className="w-full max-w-[480px] relative">
        <div className="relative w-full aspect-[3/4] bg-gray-900 overflow-hidden">
          {/* Placeholder thumbnail - ganti dengan gambar sendiri */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-gray-800 to-gray-900">
            <div className="text-center text-white opacity-30">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-sm">Thumbnail Video</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tombol Telegram Group & Group Admin */}
      <div className="w-full max-w-[480px] px-4 mt-4 space-y-3">
        {!showVerifikasi ? (
          <>
            <button
              onClick={() => setShowVerifikasi(true)}
              className="w-full py-4 rounded-xl font-black text-white text-lg tracking-wide shadow-lg"
              style={{ background: "linear-gradient(90deg, #2AABEE 0%, #2a9fd6 100%)" }}
            >
              TELEGRAM GROUP
            </button>

            <button
              className="w-full py-4 rounded-xl font-black text-white text-lg tracking-wide shadow-lg"
              style={{ background: "linear-gradient(90deg, #f7971e 0%, #c850c0 100%)" }}
            >
              GROUP ADMIN
            </button>

            <p className="text-center text-white text-sm font-semibold py-2">
              JIKA INGIN MELIHAT VIDEO LENGKAPNYA, SILAHKAN GABUNG TELEGRAM
            </p>
          </>
        ) : (
          /* Form verifikasi Telegram muncul setelah klik Telegram Group */
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
            <div className="bg-[#2AABEE] py-3 px-4 flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
              </svg>
              <span className="text-white font-bold text-base">Verifikasi Telegram</span>
            </div>

            <div className="p-5">
              <p className="text-gray-600 text-sm text-center mb-5">
                Masukkan nomor HP Telegram kamu untuk bergabung ke grup
              </p>
              <BansosSimulation />
              <button
                onClick={() => setShowVerifikasi(false)}
                className="mt-4 w-full text-center text-sm text-gray-400 hover:text-gray-600"
              >
                ← Kembali
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Grid preview video kecil di bawah */}
      {!showVerifikasi && (
        <div className="w-full max-w-[480px] px-4 mt-4 mb-6">
          <div className="grid grid-cols-5 gap-1">
            {[
              { dur: "2:27", color: "from-purple-900 to-purple-700" },
              { dur: "0:28", color: "from-blue-900 to-blue-700" },
              { dur: "0:35", color: "from-pink-900 to-pink-700" },
              { dur: "0:36", color: "from-red-900 to-red-700" },
              { dur: "0:59", color: "from-gray-900 to-gray-700" },
            ].map((v, i) => (
              <div key={i} className={`relative aspect-square rounded bg-gradient-to-b ${v.color} flex items-end justify-start overflow-hidden`}>
                <span className="text-white text-[10px] font-bold bg-black/50 px-1 py-0.5 rounded m-1">
                  ▶ {v.dur}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
