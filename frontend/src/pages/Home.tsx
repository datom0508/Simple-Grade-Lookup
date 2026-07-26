import { useState } from 'react'
import styles from '../style/Home.module.css'
import Navbar from '../components/navbar/Navbar'
import { examScoreService } from '../services/examScoreService'
import { ClipLoader } from "react-spinners"

const Home = () => {
  const [sbd, setSbd] = useState('')
  // const [searchedSbd, setSearchedSbd] = useState('')
  const [hasSearched, setHasSearched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [scoreData, setScoreData] = useState<any>(null)

  const handleSearch = async (e: any) => {
    e.preventDefault()
    if (sbd.trim()) {
      setHasSearched(true)
      setLoading(true)
      setError(null)
      setScoreData(null)

      try {
        const data = await examScoreService.getScoreById(sbd.trim())
        if (data) {
          setScoreData(data)
        } else {
          setError('Không tìm thấy kết quả cho số báo danh này.')
        }
      } catch (err: any) {
        setError(err.response?.data?.message || 'Có lỗi xảy ra khi tải dữ liệu.')
      } finally {
        setLoading(false)
      }
    }
  }

  return (
    <div className={styles.container}>
      <Navbar />

      <main className={styles.main}>
        <form className={styles.searchBox} onSubmit={handleSearch}>
          <input
            type="text"
            className={styles.input}
            placeholder="Nhập số báo danh"
            value={sbd}
            onChange={(e) => setSbd(e.target.value)}
          />
          <button type="submit" className={styles.button} disabled={loading}>
            Tra cứu
          </button>
        </form>

        {hasSearched && (
          <div className={styles.resultArea}>
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Kết quả tra cứu</h2>

              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Số báo danh</span>
                <span className={styles.infoValue}>{scoreData?.sbd}</span>
              </div>

              {loading && <ClipLoader />}
              {error && <p style={{ color: 'red' }}>{error}</p>}

              {!loading && !error && scoreData && (
                <div className={styles.scoreGrid}>

                  <div className={styles.scoreItem}>
                    <span className={styles.scoreSubject}>Toán</span>
                    <span className={styles.scoreMark}>{scoreData.toan ?? '--'}</span>
                  </div>

                  <div className={styles.scoreItem}>
                    <span className={styles.scoreSubject}>Ngữ văn</span>
                    <span className={styles.scoreMark}>{scoreData.ngu_van ?? '--'}</span>
                  </div>

                  <div className={styles.scoreItem}>
                    <span className={styles.scoreSubject}>Ngoại ngữ</span>
                    <span className={styles.scoreMark}>{scoreData.ngoai_ngu ?? '--'}</span>
                  </div>

                  <div className={styles.scoreItem}>
                    <span className={styles.scoreSubject}>Vật lý</span>
                    <span className={styles.scoreMark}>{scoreData.vat_li ?? '--'}</span>
                  </div>

                  <div className={styles.scoreItem}>
                    <span className={styles.scoreSubject}>Hóa học</span>
                    <span className={styles.scoreMark}>{scoreData.hoa_hoc ?? '--'}</span>
                  </div>

                  <div className={styles.scoreItem}>
                    <span className={styles.scoreSubject}>Sinh học</span>
                    <span className={styles.scoreMark}>{scoreData.sinh_hoc ?? '--'}</span>
                  </div>

                  <div className={styles.scoreItem}>
                    <span className={styles.scoreSubject}>Lịch sử</span>
                    <span className={styles.scoreMark}>{scoreData.lich_su ?? '--'}</span>
                  </div>

                  <div className={styles.scoreItem}>
                    <span className={styles.scoreSubject}>Địa lý</span>
                    <span className={styles.scoreMark}>{scoreData.dia_li ?? '--'}</span>
                  </div>

                  <div className={styles.scoreItem}>
                    <span className={styles.scoreSubject}>GDCD</span>
                    <span className={styles.scoreMark}>{scoreData.gdcd ?? '--'}</span>
                  </div>

                  <div className={styles.scoreItem}>
                    <span className={styles.scoreSubject}>Mã ngoại ngữ</span>
                    <span className={styles.scoreMark}>{scoreData.ma_ngoai_ngu ?? '--'}</span>
                  </div>

                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default Home
