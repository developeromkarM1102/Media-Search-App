import { useDispatch, useSelector } from 'react-redux'
import { fetchPhotos, fetchVideos } from '../API/mediaApi'
import { setLoading, setError, setResults } from '../REDUX/features/searchSlice'
import { useEffect } from 'react'
import ResultCard from './ResultCard'

const ResultGrid = () => {

    const { query, activeTab, results, loading, error } = useSelector((store) => store.search)
    const dispatch = useDispatch()

    useEffect(() => {
        if (!query) return
        const getData = async () => {
            try {
                dispatch(setLoading())
                let data = []

                if (activeTab === 'photos') {
                    let res = await fetchPhotos(query)
                    data = res.results.map((item) => ({
                        id: item.id,
                        type: 'photo',
                        title: item.alt_description || "photo",
                        thumbnail: item.urls.small,
                        src: item.urls.full,
                    }))
                }

                if (activeTab === 'videos') {
                    let res = await fetchVideos(query)

                    data = res.videos.map((item) => ({
                        id: item.id,
                        type: 'video',
                        title: item.user?.name || "video",
                        thumbnail: item.image,
                        src:
                            item.video_files?.find(file => file.file_type === "video/mp4")?.link ||
                            item.video_files?.[0]?.link ||
                            null,
                    }))
                }


                dispatch(setResults(data))

            } catch (err) {
                console.log(err)
                dispatch(setError(err.message))
            }
        }

        if (query) getData()

    }, [query, activeTab, dispatch])


    if (error) return <h1>Error</h1>
    if (loading) return <h1>Loading....</h1>

    return (
        <div className='grid grid-cols-5 gap-10 px-10 overflow-auto h-[80%]'>
            {results.map((item, idx) => {
                return <div key={idx}>
                    <ResultCard item={item} />
                </div>
            })}
        </div>
    )
}

export default ResultGrid
