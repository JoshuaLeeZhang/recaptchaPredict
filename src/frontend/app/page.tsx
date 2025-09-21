"use client"

import type { ChangeEvent } from "react"
import { useState } from "react"

export default function ImageClassifierDemo() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [classification, setClassification] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5005"

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedImage(file)
      setClassification(null)
      setErrorMessage(null)

      // Create preview URL
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const classifyImage = async () => {
    if (!selectedImage) return

    setIsLoading(true)
    setErrorMessage(null)
    setClassification(null)

    try {
      const formData = new FormData()
      formData.append("image", selectedImage)

      const response = await fetch(`${apiBaseUrl}/predict`, {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const data: { prediction?: string; error?: string } = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      if (!data.prediction) {
        throw new Error("Prediction unavailable in response")
      }

      setClassification(data.prediction)
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unexpected error"
      setErrorMessage(message)
    } finally {
      setIsLoading(false)
    }
  }

  const resetDemo = () => {
    setSelectedImage(null)
    setImagePreview(null)
    setClassification(null)
    setErrorMessage(null)
    setIsLoading(false)
  }

  return (
    <main className="min-h-screen bg-slate-50 p-8 text-slate-900">
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        <header className="text-center">
          <h1 className="mb-2 text-4xl font-semibold">Image Classifier Demo</h1>
          <p className="text-sm text-slate-600">Upload an image and let the model guess what it sees.</p>
        </header>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4">
            {!imagePreview ? (
              <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-slate-300 p-8 text-center transition hover:border-slate-400">
                <div className="space-y-1">
                  <p className="text-base font-medium">Drop an image here or click to browse</p>
                  <p className="text-xs text-slate-500">PNG or JPG up to 10MB</p>
                </div>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-lg border border-slate-200">
                  <img
                    src={imagePreview || "/placeholder.svg"}
                    alt="Uploaded preview"
                    className="max-h-80 w-full object-contain bg-slate-100"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={classifyImage}
                    disabled={isLoading}
                    className="flex-1 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-blue-400"
                  >
                    {isLoading ? "Classifying..." : "Classify Image"}
                  </button>
                  <button
                    type="button"
                    onClick={resetDemo}
                    className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                  >
                    Reset
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {errorMessage && (
          <section className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-rose-700">
            <h2 className="mb-2 text-lg font-semibold">Classification failed</h2>
            <p className="text-sm">{errorMessage}</p>
          </section>
        )}

        {classification && (
          <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-700">
            <h2 className="mb-2 text-lg font-semibold">Classification result</h2>
            <p className="text-base font-medium">{classification}</p>
          </section>
        )}
      </div>
    </main>
  )
}
