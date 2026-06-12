require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Êã ÇáÇÊÕÇá ÈŞÇÚÏÉ ÇáÈíÇäÇÊ ÈäÌÇÍ');
        app.listen(PORT, () => console.log(ÇáÓíÑİÑ íÚãá Úáì ÇáãäİĞ ));
    })
    .catch(err => console.error('ÎØÃ İí ÇáÇÊÕÇá ÈŞÇÚÏÉ ÇáÈíÇäÇÊ:', err));
