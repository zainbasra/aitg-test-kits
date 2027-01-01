module.exports=class{id(){return 'echo'}async callApi(p){return{output:require('./answers.json')[+p][1]}}};
