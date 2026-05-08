$(document).ready(function () {



    // allow logged in users to submit comments
    // $('button#delete_user_comment').click(function () {
    //     var user = $(this).attr('data-user');
    //     var comment_id = $(this).attr('data-comment-id');
    //     var ajax_url = $(this).attr('data-ajax-url');
    //     console.log("hi")
    //     // Using the core $.ajax() method
    //     $.ajax({
    //         //Url for request
    //         url: ajax_url,
    //         //THe data to send
    //         data: {
    //             comment_id: comment_id
    //         },
    //         // Whether this is post or get
    //         type: "POST",
    //
    //         // The type of data we expect back
    //         dataType: "json",
    //
    //         headers: {'X-CSRFToken': csrftoken},
    //
    //         context: this,
    //     })
    //
    //         //Code to run if the request succeeds (is done);
    //         //The response is passed to the function
    //         .done(function (json) {
    //             // alert("request received successfully");
    //             if (json.success == 'success') {
    //                 //   show the comment
    //                 var successMsg = $('<p class="tally-success">Comment added</p>');
    //                 $(this).parent().append(successMsg);
    //                 $(successMsg).appendTo($(this).parent()).fadeOut('slow', function () {
    //                     $(this).remove();
    //                 });
    //             } else {
    //                 alert("Error: " + json.error);
    //             }
    //         })
    //         //Code to run if the request fails; the raw request and
    //         // status code are passed to the function
    //         .fail(function (xhr, status, errorThrown) {
    //             alert("There was a problem");
    //             console.log("Error: " + errorThrown);
    //         })
    //         .always(function (xhr, status) {
    //             // alert("The request is complete");
    //         })
    //
    // })
})