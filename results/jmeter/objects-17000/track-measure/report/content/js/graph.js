/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 39.0, "minX": 0.0, "maxY": 1230.0, "series": [{"data": [[0.0, 39.0], [0.1, 92.0], [0.2, 102.0], [0.3, 116.0], [0.4, 127.0], [0.5, 136.0], [0.6, 151.0], [0.7, 171.0], [0.8, 182.0], [0.9, 201.0], [1.0, 216.0], [1.1, 222.0], [1.2, 231.0], [1.3, 239.0], [1.4, 244.0], [1.5, 248.0], [1.6, 251.0], [1.7, 264.0], [1.8, 275.0], [1.9, 286.0], [2.0, 290.0], [2.1, 296.0], [2.2, 306.0], [2.3, 310.0], [2.4, 316.0], [2.5, 320.0], [2.6, 325.0], [2.7, 327.0], [2.8, 328.0], [2.9, 330.0], [3.0, 331.0], [3.1, 332.0], [3.2, 334.0], [3.3, 335.0], [3.4, 336.0], [3.5, 336.0], [3.6, 337.0], [3.7, 338.0], [3.8, 339.0], [3.9, 341.0], [4.0, 341.0], [4.1, 342.0], [4.2, 343.0], [4.3, 344.0], [4.4, 345.0], [4.5, 346.0], [4.6, 348.0], [4.7, 349.0], [4.8, 350.0], [4.9, 350.0], [5.0, 351.0], [5.1, 352.0], [5.2, 353.0], [5.3, 354.0], [5.4, 354.0], [5.5, 355.0], [5.6, 355.0], [5.7, 356.0], [5.8, 356.0], [5.9, 357.0], [6.0, 358.0], [6.1, 358.0], [6.2, 359.0], [6.3, 359.0], [6.4, 360.0], [6.5, 361.0], [6.6, 361.0], [6.7, 362.0], [6.8, 362.0], [6.9, 363.0], [7.0, 364.0], [7.1, 364.0], [7.2, 365.0], [7.3, 365.0], [7.4, 366.0], [7.5, 367.0], [7.6, 367.0], [7.7, 367.0], [7.8, 368.0], [7.9, 369.0], [8.0, 369.0], [8.1, 370.0], [8.2, 370.0], [8.3, 370.0], [8.4, 371.0], [8.5, 371.0], [8.6, 372.0], [8.7, 372.0], [8.8, 373.0], [8.9, 373.0], [9.0, 373.0], [9.1, 374.0], [9.2, 374.0], [9.3, 375.0], [9.4, 375.0], [9.5, 376.0], [9.6, 376.0], [9.7, 377.0], [9.8, 377.0], [9.9, 378.0], [10.0, 378.0], [10.1, 378.0], [10.2, 379.0], [10.3, 379.0], [10.4, 380.0], [10.5, 380.0], [10.6, 380.0], [10.7, 381.0], [10.8, 381.0], [10.9, 382.0], [11.0, 382.0], [11.1, 383.0], [11.2, 383.0], [11.3, 383.0], [11.4, 384.0], [11.5, 384.0], [11.6, 385.0], [11.7, 385.0], [11.8, 386.0], [11.9, 386.0], [12.0, 387.0], [12.1, 387.0], [12.2, 388.0], [12.3, 388.0], [12.4, 388.0], [12.5, 389.0], [12.6, 389.0], [12.7, 389.0], [12.8, 390.0], [12.9, 390.0], [13.0, 390.0], [13.1, 391.0], [13.2, 391.0], [13.3, 391.0], [13.4, 391.0], [13.5, 392.0], [13.6, 392.0], [13.7, 392.0], [13.8, 393.0], [13.9, 393.0], [14.0, 393.0], [14.1, 394.0], [14.2, 394.0], [14.3, 394.0], [14.4, 395.0], [14.5, 395.0], [14.6, 395.0], [14.7, 396.0], [14.8, 396.0], [14.9, 397.0], [15.0, 397.0], [15.1, 397.0], [15.2, 398.0], [15.3, 398.0], [15.4, 399.0], [15.5, 399.0], [15.6, 400.0], [15.7, 400.0], [15.8, 401.0], [15.9, 401.0], [16.0, 402.0], [16.1, 402.0], [16.2, 402.0], [16.3, 402.0], [16.4, 403.0], [16.5, 403.0], [16.6, 403.0], [16.7, 404.0], [16.8, 404.0], [16.9, 404.0], [17.0, 405.0], [17.1, 405.0], [17.2, 406.0], [17.3, 406.0], [17.4, 406.0], [17.5, 406.0], [17.6, 407.0], [17.7, 407.0], [17.8, 407.0], [17.9, 408.0], [18.0, 408.0], [18.1, 409.0], [18.2, 409.0], [18.3, 409.0], [18.4, 410.0], [18.5, 410.0], [18.6, 410.0], [18.7, 411.0], [18.8, 411.0], [18.9, 412.0], [19.0, 412.0], [19.1, 412.0], [19.2, 412.0], [19.3, 413.0], [19.4, 413.0], [19.5, 413.0], [19.6, 414.0], [19.7, 414.0], [19.8, 414.0], [19.9, 414.0], [20.0, 415.0], [20.1, 415.0], [20.2, 416.0], [20.3, 416.0], [20.4, 416.0], [20.5, 416.0], [20.6, 417.0], [20.7, 417.0], [20.8, 417.0], [20.9, 417.0], [21.0, 418.0], [21.1, 418.0], [21.2, 418.0], [21.3, 419.0], [21.4, 419.0], [21.5, 419.0], [21.6, 419.0], [21.7, 420.0], [21.8, 420.0], [21.9, 420.0], [22.0, 421.0], [22.1, 421.0], [22.2, 421.0], [22.3, 422.0], [22.4, 422.0], [22.5, 422.0], [22.6, 422.0], [22.7, 423.0], [22.8, 423.0], [22.9, 423.0], [23.0, 423.0], [23.1, 424.0], [23.2, 424.0], [23.3, 424.0], [23.4, 424.0], [23.5, 425.0], [23.6, 425.0], [23.7, 425.0], [23.8, 425.0], [23.9, 426.0], [24.0, 426.0], [24.1, 426.0], [24.2, 426.0], [24.3, 426.0], [24.4, 427.0], [24.5, 427.0], [24.6, 427.0], [24.7, 428.0], [24.8, 428.0], [24.9, 428.0], [25.0, 429.0], [25.1, 429.0], [25.2, 429.0], [25.3, 429.0], [25.4, 430.0], [25.5, 430.0], [25.6, 430.0], [25.7, 431.0], [25.8, 431.0], [25.9, 431.0], [26.0, 432.0], [26.1, 432.0], [26.2, 432.0], [26.3, 433.0], [26.4, 433.0], [26.5, 433.0], [26.6, 433.0], [26.7, 434.0], [26.8, 434.0], [26.9, 434.0], [27.0, 435.0], [27.1, 435.0], [27.2, 435.0], [27.3, 435.0], [27.4, 436.0], [27.5, 436.0], [27.6, 436.0], [27.7, 437.0], [27.8, 437.0], [27.9, 437.0], [28.0, 438.0], [28.1, 438.0], [28.2, 438.0], [28.3, 439.0], [28.4, 439.0], [28.5, 439.0], [28.6, 439.0], [28.7, 440.0], [28.8, 440.0], [28.9, 441.0], [29.0, 441.0], [29.1, 441.0], [29.2, 442.0], [29.3, 442.0], [29.4, 442.0], [29.5, 443.0], [29.6, 443.0], [29.7, 444.0], [29.8, 444.0], [29.9, 444.0], [30.0, 445.0], [30.1, 445.0], [30.2, 446.0], [30.3, 446.0], [30.4, 447.0], [30.5, 447.0], [30.6, 448.0], [30.7, 448.0], [30.8, 449.0], [30.9, 449.0], [31.0, 450.0], [31.1, 450.0], [31.2, 450.0], [31.3, 451.0], [31.4, 451.0], [31.5, 452.0], [31.6, 452.0], [31.7, 453.0], [31.8, 453.0], [31.9, 453.0], [32.0, 454.0], [32.1, 454.0], [32.2, 454.0], [32.3, 454.0], [32.4, 455.0], [32.5, 455.0], [32.6, 456.0], [32.7, 456.0], [32.8, 456.0], [32.9, 457.0], [33.0, 457.0], [33.1, 458.0], [33.2, 458.0], [33.3, 458.0], [33.4, 459.0], [33.5, 459.0], [33.6, 459.0], [33.7, 460.0], [33.8, 461.0], [33.9, 461.0], [34.0, 462.0], [34.1, 462.0], [34.2, 463.0], [34.3, 463.0], [34.4, 464.0], [34.5, 464.0], [34.6, 465.0], [34.7, 465.0], [34.8, 466.0], [34.9, 466.0], [35.0, 467.0], [35.1, 467.0], [35.2, 467.0], [35.3, 468.0], [35.4, 468.0], [35.5, 469.0], [35.6, 469.0], [35.7, 470.0], [35.8, 470.0], [35.9, 471.0], [36.0, 471.0], [36.1, 472.0], [36.2, 472.0], [36.3, 473.0], [36.4, 474.0], [36.5, 474.0], [36.6, 474.0], [36.7, 475.0], [36.8, 475.0], [36.9, 476.0], [37.0, 476.0], [37.1, 477.0], [37.2, 477.0], [37.3, 478.0], [37.4, 478.0], [37.5, 478.0], [37.6, 479.0], [37.7, 479.0], [37.8, 479.0], [37.9, 480.0], [38.0, 480.0], [38.1, 481.0], [38.2, 481.0], [38.3, 482.0], [38.4, 482.0], [38.5, 483.0], [38.6, 483.0], [38.7, 484.0], [38.8, 484.0], [38.9, 485.0], [39.0, 485.0], [39.1, 486.0], [39.2, 486.0], [39.3, 487.0], [39.4, 487.0], [39.5, 488.0], [39.6, 488.0], [39.7, 489.0], [39.8, 489.0], [39.9, 490.0], [40.0, 490.0], [40.1, 491.0], [40.2, 491.0], [40.3, 492.0], [40.4, 492.0], [40.5, 492.0], [40.6, 493.0], [40.7, 493.0], [40.8, 493.0], [40.9, 494.0], [41.0, 494.0], [41.1, 494.0], [41.2, 495.0], [41.3, 495.0], [41.4, 496.0], [41.5, 496.0], [41.6, 496.0], [41.7, 497.0], [41.8, 497.0], [41.9, 498.0], [42.0, 498.0], [42.1, 499.0], [42.2, 499.0], [42.3, 500.0], [42.4, 501.0], [42.5, 501.0], [42.6, 501.0], [42.7, 502.0], [42.8, 503.0], [42.9, 503.0], [43.0, 504.0], [43.1, 504.0], [43.2, 505.0], [43.3, 505.0], [43.4, 506.0], [43.5, 506.0], [43.6, 507.0], [43.7, 508.0], [43.8, 508.0], [43.9, 509.0], [44.0, 509.0], [44.1, 510.0], [44.2, 510.0], [44.3, 510.0], [44.4, 511.0], [44.5, 512.0], [44.6, 512.0], [44.7, 513.0], [44.8, 513.0], [44.9, 514.0], [45.0, 514.0], [45.1, 515.0], [45.2, 516.0], [45.3, 516.0], [45.4, 516.0], [45.5, 517.0], [45.6, 517.0], [45.7, 518.0], [45.8, 518.0], [45.9, 518.0], [46.0, 519.0], [46.1, 519.0], [46.2, 520.0], [46.3, 520.0], [46.4, 520.0], [46.5, 521.0], [46.6, 521.0], [46.7, 521.0], [46.8, 522.0], [46.9, 522.0], [47.0, 523.0], [47.1, 523.0], [47.2, 524.0], [47.3, 524.0], [47.4, 525.0], [47.5, 525.0], [47.6, 526.0], [47.7, 526.0], [47.8, 527.0], [47.9, 527.0], [48.0, 528.0], [48.1, 529.0], [48.2, 530.0], [48.3, 531.0], [48.4, 531.0], [48.5, 532.0], [48.6, 532.0], [48.7, 533.0], [48.8, 533.0], [48.9, 534.0], [49.0, 534.0], [49.1, 535.0], [49.2, 535.0], [49.3, 536.0], [49.4, 537.0], [49.5, 537.0], [49.6, 538.0], [49.7, 538.0], [49.8, 539.0], [49.9, 539.0], [50.0, 540.0], [50.1, 540.0], [50.2, 541.0], [50.3, 542.0], [50.4, 542.0], [50.5, 543.0], [50.6, 543.0], [50.7, 544.0], [50.8, 545.0], [50.9, 545.0], [51.0, 545.0], [51.1, 546.0], [51.2, 547.0], [51.3, 547.0], [51.4, 548.0], [51.5, 548.0], [51.6, 549.0], [51.7, 549.0], [51.8, 550.0], [51.9, 550.0], [52.0, 550.0], [52.1, 551.0], [52.2, 551.0], [52.3, 552.0], [52.4, 553.0], [52.5, 554.0], [52.6, 554.0], [52.7, 554.0], [52.8, 555.0], [52.9, 555.0], [53.0, 556.0], [53.1, 556.0], [53.2, 557.0], [53.3, 557.0], [53.4, 558.0], [53.5, 559.0], [53.6, 559.0], [53.7, 560.0], [53.8, 560.0], [53.9, 561.0], [54.0, 561.0], [54.1, 561.0], [54.2, 562.0], [54.3, 562.0], [54.4, 562.0], [54.5, 563.0], [54.6, 563.0], [54.7, 564.0], [54.8, 565.0], [54.9, 565.0], [55.0, 566.0], [55.1, 566.0], [55.2, 567.0], [55.3, 567.0], [55.4, 568.0], [55.5, 569.0], [55.6, 569.0], [55.7, 570.0], [55.8, 571.0], [55.9, 571.0], [56.0, 572.0], [56.1, 573.0], [56.2, 573.0], [56.3, 574.0], [56.4, 575.0], [56.5, 575.0], [56.6, 576.0], [56.7, 576.0], [56.8, 576.0], [56.9, 577.0], [57.0, 578.0], [57.1, 578.0], [57.2, 579.0], [57.3, 579.0], [57.4, 580.0], [57.5, 581.0], [57.6, 581.0], [57.7, 582.0], [57.8, 582.0], [57.9, 583.0], [58.0, 583.0], [58.1, 584.0], [58.2, 585.0], [58.3, 585.0], [58.4, 585.0], [58.5, 586.0], [58.6, 586.0], [58.7, 587.0], [58.8, 588.0], [58.9, 588.0], [59.0, 589.0], [59.1, 590.0], [59.2, 590.0], [59.3, 591.0], [59.4, 591.0], [59.5, 592.0], [59.6, 592.0], [59.7, 593.0], [59.8, 594.0], [59.9, 594.0], [60.0, 595.0], [60.1, 596.0], [60.2, 596.0], [60.3, 597.0], [60.4, 597.0], [60.5, 598.0], [60.6, 598.0], [60.7, 598.0], [60.8, 599.0], [60.9, 599.0], [61.0, 600.0], [61.1, 601.0], [61.2, 602.0], [61.3, 602.0], [61.4, 603.0], [61.5, 603.0], [61.6, 604.0], [61.7, 604.0], [61.8, 605.0], [61.9, 605.0], [62.0, 606.0], [62.1, 606.0], [62.2, 607.0], [62.3, 608.0], [62.4, 608.0], [62.5, 608.0], [62.6, 609.0], [62.7, 609.0], [62.8, 610.0], [62.9, 611.0], [63.0, 611.0], [63.1, 612.0], [63.2, 612.0], [63.3, 613.0], [63.4, 613.0], [63.5, 614.0], [63.6, 615.0], [63.7, 615.0], [63.8, 616.0], [63.9, 616.0], [64.0, 617.0], [64.1, 618.0], [64.2, 618.0], [64.3, 619.0], [64.4, 619.0], [64.5, 620.0], [64.6, 620.0], [64.7, 621.0], [64.8, 621.0], [64.9, 622.0], [65.0, 623.0], [65.1, 623.0], [65.2, 624.0], [65.3, 625.0], [65.4, 625.0], [65.5, 626.0], [65.6, 626.0], [65.7, 627.0], [65.8, 627.0], [65.9, 628.0], [66.0, 629.0], [66.1, 630.0], [66.2, 631.0], [66.3, 631.0], [66.4, 632.0], [66.5, 632.0], [66.6, 633.0], [66.7, 633.0], [66.8, 634.0], [66.9, 634.0], [67.0, 635.0], [67.1, 636.0], [67.2, 636.0], [67.3, 637.0], [67.4, 638.0], [67.5, 638.0], [67.6, 639.0], [67.7, 639.0], [67.8, 640.0], [67.9, 640.0], [68.0, 641.0], [68.1, 641.0], [68.2, 642.0], [68.3, 643.0], [68.4, 643.0], [68.5, 644.0], [68.6, 644.0], [68.7, 645.0], [68.8, 646.0], [68.9, 646.0], [69.0, 647.0], [69.1, 648.0], [69.2, 648.0], [69.3, 649.0], [69.4, 650.0], [69.5, 650.0], [69.6, 651.0], [69.7, 651.0], [69.8, 652.0], [69.9, 653.0], [70.0, 653.0], [70.1, 653.0], [70.2, 654.0], [70.3, 654.0], [70.4, 655.0], [70.5, 656.0], [70.6, 656.0], [70.7, 657.0], [70.8, 657.0], [70.9, 658.0], [71.0, 658.0], [71.1, 659.0], [71.2, 659.0], [71.3, 660.0], [71.4, 660.0], [71.5, 661.0], [71.6, 661.0], [71.7, 661.0], [71.8, 662.0], [71.9, 662.0], [72.0, 663.0], [72.1, 663.0], [72.2, 663.0], [72.3, 664.0], [72.4, 664.0], [72.5, 665.0], [72.6, 666.0], [72.7, 666.0], [72.8, 666.0], [72.9, 667.0], [73.0, 667.0], [73.1, 668.0], [73.2, 668.0], [73.3, 669.0], [73.4, 669.0], [73.5, 670.0], [73.6, 670.0], [73.7, 671.0], [73.8, 671.0], [73.9, 672.0], [74.0, 672.0], [74.1, 673.0], [74.2, 673.0], [74.3, 674.0], [74.4, 674.0], [74.5, 675.0], [74.6, 675.0], [74.7, 676.0], [74.8, 676.0], [74.9, 677.0], [75.0, 678.0], [75.1, 678.0], [75.2, 679.0], [75.3, 680.0], [75.4, 680.0], [75.5, 681.0], [75.6, 681.0], [75.7, 682.0], [75.8, 683.0], [75.9, 684.0], [76.0, 684.0], [76.1, 685.0], [76.2, 686.0], [76.3, 686.0], [76.4, 687.0], [76.5, 687.0], [76.6, 688.0], [76.7, 688.0], [76.8, 689.0], [76.9, 690.0], [77.0, 690.0], [77.1, 691.0], [77.2, 692.0], [77.3, 693.0], [77.4, 693.0], [77.5, 694.0], [77.6, 694.0], [77.7, 695.0], [77.8, 696.0], [77.9, 697.0], [78.0, 698.0], [78.1, 698.0], [78.2, 699.0], [78.3, 700.0], [78.4, 701.0], [78.5, 701.0], [78.6, 702.0], [78.7, 703.0], [78.8, 704.0], [78.9, 705.0], [79.0, 706.0], [79.1, 707.0], [79.2, 708.0], [79.3, 708.0], [79.4, 709.0], [79.5, 710.0], [79.6, 711.0], [79.7, 711.0], [79.8, 712.0], [79.9, 713.0], [80.0, 714.0], [80.1, 715.0], [80.2, 716.0], [80.3, 717.0], [80.4, 717.0], [80.5, 718.0], [80.6, 719.0], [80.7, 720.0], [80.8, 720.0], [80.9, 721.0], [81.0, 722.0], [81.1, 722.0], [81.2, 723.0], [81.3, 724.0], [81.4, 725.0], [81.5, 726.0], [81.6, 727.0], [81.7, 727.0], [81.8, 728.0], [81.9, 729.0], [82.0, 730.0], [82.1, 730.0], [82.2, 731.0], [82.3, 732.0], [82.4, 732.0], [82.5, 733.0], [82.6, 734.0], [82.7, 735.0], [82.8, 735.0], [82.9, 736.0], [83.0, 737.0], [83.1, 737.0], [83.2, 738.0], [83.3, 738.0], [83.4, 739.0], [83.5, 740.0], [83.6, 740.0], [83.7, 741.0], [83.8, 741.0], [83.9, 742.0], [84.0, 743.0], [84.1, 744.0], [84.2, 745.0], [84.3, 746.0], [84.4, 746.0], [84.5, 747.0], [84.6, 747.0], [84.7, 748.0], [84.8, 749.0], [84.9, 749.0], [85.0, 750.0], [85.1, 751.0], [85.2, 751.0], [85.3, 752.0], [85.4, 753.0], [85.5, 754.0], [85.6, 755.0], [85.7, 756.0], [85.8, 757.0], [85.9, 757.0], [86.0, 757.0], [86.1, 758.0], [86.2, 758.0], [86.3, 759.0], [86.4, 760.0], [86.5, 761.0], [86.6, 761.0], [86.7, 762.0], [86.8, 763.0], [86.9, 764.0], [87.0, 765.0], [87.1, 765.0], [87.2, 766.0], [87.3, 767.0], [87.4, 768.0], [87.5, 768.0], [87.6, 769.0], [87.7, 770.0], [87.8, 771.0], [87.9, 772.0], [88.0, 772.0], [88.1, 773.0], [88.2, 774.0], [88.3, 774.0], [88.4, 775.0], [88.5, 776.0], [88.6, 777.0], [88.7, 778.0], [88.8, 779.0], [88.9, 780.0], [89.0, 780.0], [89.1, 782.0], [89.2, 782.0], [89.3, 783.0], [89.4, 784.0], [89.5, 785.0], [89.6, 786.0], [89.7, 787.0], [89.8, 788.0], [89.9, 789.0], [90.0, 790.0], [90.1, 791.0], [90.2, 792.0], [90.3, 792.0], [90.4, 793.0], [90.5, 794.0], [90.6, 796.0], [90.7, 797.0], [90.8, 798.0], [90.9, 799.0], [91.0, 801.0], [91.1, 802.0], [91.2, 804.0], [91.3, 805.0], [91.4, 807.0], [91.5, 807.0], [91.6, 809.0], [91.7, 810.0], [91.8, 810.0], [91.9, 811.0], [92.0, 813.0], [92.1, 814.0], [92.2, 815.0], [92.3, 817.0], [92.4, 818.0], [92.5, 819.0], [92.6, 821.0], [92.7, 822.0], [92.8, 823.0], [92.9, 825.0], [93.0, 826.0], [93.1, 827.0], [93.2, 828.0], [93.3, 828.0], [93.4, 830.0], [93.5, 831.0], [93.6, 832.0], [93.7, 835.0], [93.8, 836.0], [93.9, 837.0], [94.0, 839.0], [94.1, 841.0], [94.2, 843.0], [94.3, 845.0], [94.4, 847.0], [94.5, 849.0], [94.6, 852.0], [94.7, 855.0], [94.8, 858.0], [94.9, 861.0], [95.0, 864.0], [95.1, 868.0], [95.2, 870.0], [95.3, 871.0], [95.4, 875.0], [95.5, 877.0], [95.6, 879.0], [95.7, 881.0], [95.8, 884.0], [95.9, 888.0], [96.0, 891.0], [96.1, 894.0], [96.2, 897.0], [96.3, 899.0], [96.4, 903.0], [96.5, 906.0], [96.6, 908.0], [96.7, 913.0], [96.8, 915.0], [96.9, 917.0], [97.0, 921.0], [97.1, 922.0], [97.2, 924.0], [97.3, 928.0], [97.4, 930.0], [97.5, 933.0], [97.6, 936.0], [97.7, 939.0], [97.8, 942.0], [97.9, 947.0], [98.0, 951.0], [98.1, 954.0], [98.2, 958.0], [98.3, 964.0], [98.4, 974.0], [98.5, 980.0], [98.6, 997.0], [98.7, 1023.0], [98.8, 1035.0], [98.9, 1047.0], [99.0, 1059.0], [99.1, 1073.0], [99.2, 1086.0], [99.3, 1104.0], [99.4, 1115.0], [99.5, 1125.0], [99.6, 1145.0], [99.7, 1156.0], [99.8, 1165.0], [99.9, 1190.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 6.0, "minX": 0.0, "maxY": 2723.0, "series": [{"data": [[0.0, 15.0], [600.0, 1777.0], [700.0, 1292.0], [800.0, 549.0], [200.0, 130.0], [900.0, 237.0], [1000.0, 66.0], [1100.0, 69.0], [300.0, 1374.0], [1200.0, 6.0], [400.0, 2723.0], [100.0, 73.0], [500.0, 1909.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1200.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 4331.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 5889.0, "series": [{"data": [[0.0, 4331.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5889.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 23.586705202312135, "minX": 1.79684088E12, "maxY": 49.73695512132274, "series": [{"data": [[1.79684088E12, 23.586705202312135], [1.79684094E12, 49.66398313206841], [1.796841E12, 49.73695512132274]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796841E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 156.5769230769231, "minX": 1.0, "maxY": 1128.0, "series": [{"data": [[2.0, 1068.0], [3.0, 1086.0], [4.0, 1107.0], [5.0, 1123.0], [6.0, 1125.0], [7.0, 1124.0], [8.0, 1128.0], [9.0, 1127.0], [10.0, 1058.142857142857], [11.0, 417.625], [12.0, 190.85714285714286], [13.0, 255.83333333333331], [14.0, 339.375], [15.0, 299.92857142857144], [16.0, 338.7272727272727], [17.0, 263.8695652173913], [18.0, 222.44], [19.0, 156.5769230769231], [20.0, 252.33333333333331], [21.0, 408.9], [22.0, 518.6666666666666], [23.0, 657.0], [24.0, 637.6666666666666], [25.0, 601.6999999999999], [26.0, 465.57894736842104], [27.0, 380.8666666666667], [28.0, 448.18181818181813], [29.0, 547.9090909090909], [30.0, 435.23999999999995], [31.0, 289.7199999999999], [32.0, 301.9565217391305], [33.0, 414.38461538461536], [34.0, 464.625], [35.0, 466.47058823529414], [36.0, 549.875], [37.0, 598.6470588235294], [38.0, 486.5652173913043], [39.0, 357.59090909090907], [40.0, 422.1875], [41.0, 503.70588235294116], [42.0, 510.75000000000006], [43.0, 489.0], [44.0, 446.34782608695645], [45.0, 465.42857142857144], [46.0, 519.6666666666666], [47.0, 606.6923076923077], [48.0, 622.6111111111111], [49.0, 618.6153846153846], [50.0, 572.8955706096884], [1.0, 1059.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.81438356164387, 564.4413894324846]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 1009.1666666666666, "minX": 1.79684088E12, "maxY": 712001.7833333333, "series": [{"data": [[1.79684088E12, 47220.86666666667], [1.79684094E12, 712001.7833333333], [1.796841E12, 635579.2833333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684088E12, 1009.1666666666666], [1.79684094E12, 15216.25], [1.796841E12, 13582.916666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796841E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 326.5953757225435, "minX": 1.79684088E12, "maxY": 577.9201202490862, "series": [{"data": [[1.79684088E12, 326.5953757225435], [1.79684094E12, 568.183822119993], [1.796841E12, 577.9201202490862]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796841E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 326.50867052023165, "minX": 1.79684088E12, "maxY": 577.9108868370199, "series": [{"data": [[1.79684088E12, 326.50867052023165], [1.79684094E12, 568.1525781100229], [1.796841E12, 577.9108868370199]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796841E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 1.4474983895211533, "minX": 1.79684088E12, "maxY": 34.73410404624274, "series": [{"data": [[1.79684088E12, 34.73410404624274], [1.79684094E12, 3.033544182480347], [1.796841E12, 1.4474983895211533]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796841E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 39.0, "minX": 1.79684088E12, "maxY": 1230.0, "series": [{"data": [[1.79684088E12, 1198.0], [1.79684094E12, 1135.0], [1.796841E12, 1230.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684088E12, 549.4000000000001], [1.79684094E12, 773.1999999999998], [1.796841E12, 822.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684088E12, 1141.7099999999998], [1.79684094E12, 973.8199999999997], [1.796841E12, 1124.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684088E12, 729.0999999999997], [1.79684094E12, 824.0], [1.796841E12, 902.0999999999995]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684088E12, 39.0], [1.79684094E12, 269.0], [1.796841E12, 296.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684088E12, 264.0], [1.79684094E12, 548.0], [1.796841E12, 546.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796841E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 180.0, "minX": 4.0, "maxY": 1115.0, "series": [{"data": [[4.0, 1052.0], [8.0, 1115.0], [36.0, 492.0], [41.0, 991.0], [43.0, 947.0], [52.0, 180.0], [53.0, 654.0], [55.0, 1100.0], [57.0, 750.5], [61.0, 710.0], [62.0, 802.5], [67.0, 745.0], [65.0, 762.0], [66.0, 767.5], [64.0, 755.5], [68.0, 575.5], [70.0, 577.5], [73.0, 520.0], [75.0, 555.0], [72.0, 547.0], [74.0, 616.5], [76.0, 591.5], [79.0, 592.0], [77.0, 587.0], [78.0, 548.0], [80.0, 545.5], [83.0, 554.0], [81.0, 441.0], [84.0, 577.5], [86.0, 581.5], [87.0, 657.0], [85.0, 651.0], [90.0, 506.5], [91.0, 521.5], [88.0, 586.5], [89.0, 511.5], [95.0, 495.0], [93.0, 576.0], [92.0, 389.5], [96.0, 505.0], [98.0, 374.0], [99.0, 558.0], [97.0, 534.0], [100.0, 478.0], [101.0, 468.0], [103.0, 460.0], [102.0, 487.5], [107.0, 480.0], [104.0, 472.0], [105.0, 476.0], [106.0, 491.5], [110.0, 521.5], [108.0, 441.5], [111.0, 473.0], [109.0, 449.0], [113.0, 440.0], [116.0, 435.0], [118.0, 379.0], [119.0, 404.0], [117.0, 346.0], [120.0, 424.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 120.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 180.0, "minX": 4.0, "maxY": 1115.0, "series": [{"data": [[4.0, 1048.0], [8.0, 1115.0], [36.0, 491.5], [41.0, 991.0], [43.0, 947.0], [52.0, 180.0], [53.0, 654.0], [55.0, 1100.0], [57.0, 750.5], [61.0, 710.0], [62.0, 802.5], [67.0, 745.0], [65.0, 762.0], [66.0, 767.5], [64.0, 755.5], [68.0, 575.5], [70.0, 577.0], [73.0, 520.0], [75.0, 555.0], [72.0, 547.0], [74.0, 616.5], [76.0, 591.5], [79.0, 592.0], [77.0, 587.0], [78.0, 548.0], [80.0, 545.5], [83.0, 554.0], [81.0, 441.0], [84.0, 577.5], [86.0, 581.5], [87.0, 657.0], [85.0, 651.0], [90.0, 506.5], [91.0, 521.5], [88.0, 586.5], [89.0, 511.5], [95.0, 495.0], [93.0, 576.0], [92.0, 389.5], [96.0, 505.0], [98.0, 374.0], [99.0, 558.0], [97.0, 534.0], [100.0, 478.0], [101.0, 467.0], [103.0, 460.0], [102.0, 487.5], [107.0, 480.0], [104.0, 472.0], [105.0, 476.0], [106.0, 491.5], [110.0, 521.5], [108.0, 441.5], [111.0, 473.0], [109.0, 449.0], [113.0, 440.0], [116.0, 435.0], [118.0, 379.0], [119.0, 404.0], [117.0, 346.0], [120.0, 424.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 120.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 6.35, "minX": 1.79684088E12, "maxY": 87.2, "series": [{"data": [[1.79684088E12, 6.35], [1.79684094E12, 87.2], [1.796841E12, 76.78333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796841E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 5.766666666666667, "minX": 1.79684088E12, "maxY": 86.95, "series": [{"data": [[1.79684088E12, 5.766666666666667], [1.79684094E12, 86.95], [1.796841E12, 77.61666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.796841E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 5.766666666666667, "minX": 1.79684088E12, "maxY": 86.95, "series": [{"data": [[1.79684088E12, 5.766666666666667], [1.79684094E12, 86.95], [1.796841E12, 77.61666666666666]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796841E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 5.766666666666667, "minX": 1.79684088E12, "maxY": 86.95, "series": [{"data": [[1.79684088E12, 5.766666666666667], [1.79684094E12, 86.95], [1.796841E12, 77.61666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.796841E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

