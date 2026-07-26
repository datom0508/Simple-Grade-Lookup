import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { ClipLoader } from 'react-spinners'
import Navbar from '../components/navbar/Navbar'
import styles from '../style/GradeDistribution.module.css'
import { examScoreService } from '../services/examScoreService'

const subjects = [
  { value: 'toan', label: 'Toán' },
  { value: 'ngu_van', label: 'Ngữ văn' },
  { value: 'ngoai_ngu', label: 'Ngoại ngữ' },
  { value: 'vat_li', label: 'Vật lý' },
  { value: 'hoa_hoc', label: 'Hóa học' },
  { value: 'sinh_hoc', label: 'Sinh học' },
  { value: 'lich_su', label: 'Lịch sử' },
  { value: 'dia_li', label: 'Địa lý' },
  { value: 'gdcd', label: 'GDCD' },
]

const GradeDistribution = () => {
  const [selectedSubject, setSelectedSubject] = useState(subjects[0].value)
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDistribution = async (subject: string) => {
      setLoading(true)
      setError(null)
      try {
        const response = await examScoreService.getScoreDistribution(subject)

        const chartData = [
          { name: '>= 8', count: response.level1 || 0 },
          { name: '6 - 7.9', count: response.level2 || 0 },
          { name: '4 - 5.9', count: response.level3 || 0 },
          { name: '< 4', count: response.level4 || 0 },
        ]
        setData(chartData)
      } catch (err: any) {
        setError(err.response?.data?.message || 'Có lỗi xảy ra khi tải dữ liệu.')
      } finally {
        setLoading(false)
      }
    }

    fetchDistribution(selectedSubject)
  }, [selectedSubject])

  return (
    <div className={styles.container}>
      <Navbar />
      <div className={styles.main}>
        <h2 className={styles.title}>Phổ điểm môn thi</h2>

        <div className={styles.controls}>
          <select
            className={styles.select}
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
          >
            {subjects.map(sub => (
              <option key={sub.value} value={sub.value}>{sub.label}</option>
            ))}
          </select>
        </div>

        <div className={styles.chartContainer}>
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
              <ClipLoader />
            </div>
          ) : error ? (
            <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3d6188" name="Số lượng thí sinh" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  )
}

export default GradeDistribution
