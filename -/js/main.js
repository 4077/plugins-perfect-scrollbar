var plugins_perfectScrollbar__main = {

    bind: function (data) {
        $(data.selector).perfectScrollbar(data.options);
    },

    update: function (data) {
        $(data.selector).perfectScrollbar("update");
    }
};
