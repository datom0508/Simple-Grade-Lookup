import { useState, useEffect } from 'react'
import { ClipLoader } from 'react-spinners'
import Navbar from '../components/navbar/Navbar'
import styles from '../style/Top10GroupA.module.css'
import { examScoreService } from '../services/examScoreService'

const Top10GroupA = () => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTop10 = async () => {
      try {
        const response = await examScoreService.getTop10GroupA()
        setData(response)
      } catch (err: any) {
        setError(err.response?.data?.message || 'Có lỗi xảy ra khi tải dữ liệu.')
      } finally {
        setLoading(false)
      }
    }

    fetchTop10()
  }, [])

  return (
    <div className={styles.container}>
      <Navbar />
      <div className={styles.main}>
        <h2 className={styles.title}>10 thí sinh khối A có điểm cao nhất</h2>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
            <ClipLoader />
          </div>
        ) : error ? (
          <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Xếp hạng</th>
                  <th>Số báo danh</th>
                  <th>Toán</th>
                  <th>Vật lý</th>
                  <th>Hóa học</th>
                  <th>Tổng điểm</th>
                </tr>
              </thead>
              <tbody>
                {data.map((student, index) => {
                  const toan = student.toan || 0
                  const vat_li = student.vat_li || 0
                  const hoa_hoc = student.hoa_hoc || 0
                  const total = toan + vat_li + hoa_hoc

                  return (
                    <tr key={student.sbd}>
                      <td className={styles.rank}>#{index + 1}</td>
                      <td className={styles.id}>{student.sbd}</td>
                      <td className={styles.scores}>{toan}</td>
                      <td className={styles.scores}>{vat_li}</td>
                      <td className={styles.scores}>{hoa_hoc}</td>
                      <td className={styles.totalScore}>{total.toFixed(2)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Top10GroupA
