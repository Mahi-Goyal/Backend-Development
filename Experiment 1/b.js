const Outer = {
    AnotherObject : {
        Greet : "Have a good day!"
    },
    Message : function() {
        return ("We are exporting objects.")
    }
}

module.exports = Outer;