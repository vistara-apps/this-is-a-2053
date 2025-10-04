import React, { useRef, useState } from 'react'
import { Upload, Image, Check, X } from 'lucide-react'

function UploadZone({ uploadedFiles, onFileUpload, onGenerate }) {
  const [dragActive, setDragActive] = useState('')
  const logoRef = useRef()
  const image1Ref = useRef()
  const image2Ref = useRef()

  const handleDrag = (e, type) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(type)
    } else if (e.type === "dragleave") {
      setDragActive('')
    }
  }

  const handleDrop = (e, type) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive('')
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (file.type.startsWith('image/')) {
        onFileUpload(type, file)
      }
    }
  }

  const handleFileSelect = (e, type) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      if (file.type.startsWith('image/')) {
        onFileUpload(type, file)
      }
    }
  }

  const removeFile = (type) => {
    onFileUpload(type, null)
  }

  const UploadBox = ({ type, title, description, file, inputRef }) => (
    <div className="relative">
      <div 
        className={`border-2 border-dashed rounded-lg p-xl text-center cursor-pointer transition-all ${
          dragActive === type 
            ? 'border-primary bg-primary/10 shadow-glow' 
            : file 
              ? 'border-green-500 bg-green-500/10' 
              : 'border-border hover:border-border/60'
        }`}
        onDragEnter={(e) => handleDrag(e, type)}
        onDragLeave={(e) => handleDrag(e, type)}
        onDragOver={(e) => handleDrag(e, type)}
        onDrop={(e) => handleDrop(e, type)}
        onClick={() => !file && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={(e) => handleFileSelect(e, type)}
          className="hidden"
        />
        
        {file ? (
          <div className="space-y-md">
            <div className="w-16 h-16 mx-auto bg-green-500 rounded-full flex items-center justify-center">
              <Check className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="font-medium text-green-400">{file.name}</div>
              <div className="text-sm text-textMuted">{(file.size / 1024).toFixed(1)}KB</div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation()
                removeFile(type)
              }}
              className="absolute top-sm right-sm w-6 h-6 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        ) : (
          <div className="space-y-md">
            <div className="w-16 h-16 mx-auto bg-surface border border-border rounded-lg flex items-center justify-center">
              {type === 'logo' ? <Image className="w-8 h-8 text-textMuted" /> : <Upload className="w-8 h-8 text-textMuted" />}
            </div>
            <div>
              <div className="font-medium">{title}</div>
              <div className="text-sm text-textMuted">{description}</div>
            </div>
            <div className="text-xs text-textMuted">
              PNG, JPG up to 10MB
            </div>
          </div>
        )}
      </div>
    </div>
  )

  const allFilesUploaded = uploadedFiles.logo && uploadedFiles.image1 && uploadedFiles.image2

  return (
    <section className="py-xl">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-xl">
          <h2 className="text-2xl md:text-3xl font-semibold mb-md">Upload Your Brand Assets</h2>
          <p className="text-textMuted">Upload your logo and 2 brand images to generate your complete brand kit</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg mb-xl">
          <UploadBox
            type="logo"
            title="Upload Logo"
            description="Your primary logo file"
            file={uploadedFiles.logo}
            inputRef={logoRef}
          />
          <UploadBox
            type="image1"
            title="Brand Image 1"
            description="Representative brand imagery"
            file={uploadedFiles.image1}
            inputRef={image1Ref}
          />
          <UploadBox
            type="image2"
            title="Brand Image 2"
            description="Additional brand context"
            file={uploadedFiles.image2}
            inputRef={image2Ref}
          />
        </div>

        {allFilesUploaded && (
          <div className="text-center animate-fade-in">
            <button
              onClick={onGenerate}
              className="bg-gradient-to-r from-primary to-accent text-white py-lg px-2xl rounded-lg font-semibold text-lg hover:shadow-glow transition-all transform hover:scale-105"
            >
              Generate Brand Kit - $5
            </button>
            <p className="text-sm text-textMuted mt-md">
              Processing typically takes 30-60 seconds
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default UploadZone