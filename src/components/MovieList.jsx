import React from 'react'

const MovieList = ({ movies }) => {
    console.log(movies)
    return (
        <div className='movie-container'>
            <table border="1" cellPadding="5">
                <thead>
                    <tr >
                        <th>Title</th>
                        <th>Genre</th>
                        <th>Year</th>
                    </tr>
                </thead>
                <tbody>
                        {movies.map((movie, index) => (
                            <tr key={index}>
                                <td>{movie.title}</td>
                                <td>{movie.genre}</td>
                                <td>{movie.year}</td>
                            </tr>
                        ))}
                </tbody>
            </table>
        </div>
    )
}

export default MovieList
