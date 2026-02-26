import { useState, useEffect } from 'react'
import { MdDelete } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'
import { SectionTitle, ActionButton, Spinner } from '../ui'
import { mockGallery } from '../../services/mockData'
// import { galleryService } from '../../services'

const Gallery = () => {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
   const navigate = useNavigate()
  useEffect(() => {
    const fetch = async () => {
      try {
        // const data = await galleryService.getGallery()
        // setImages(data)
        setImages(mockGallery)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const handleDelete = async (id) => {
    try {
      // await galleryService.deleteMedia(id)
      setImages((prev) => prev.filter((img) => img.id !== id))
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div>
      <SectionTitle title="Gallery" />
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
         <ActionButton
  label="Add New Images/Videos"
  onClick={() => navigate('/gallery/add')}
/>
      </div>

      {loading ? <Spinner /> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {images.map((img) => (
            <div key={img.id} style={{ position: 'relative', borderRadius: 14, overflow: 'hidden' }}>
              <img src={img.url} alt="" style={{ width: '100%', height: 180, objectFit: 'cover', display: 'block' }} />
              <button
                onClick={() => handleDelete(img.id)}
                style={{ position: 'absolute', top: 8, right: 8, width: 32, height: 32, background: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.15)' }}
              >
                <MdDelete size={16} style={{ color: '#E85D75' }} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Gallery
