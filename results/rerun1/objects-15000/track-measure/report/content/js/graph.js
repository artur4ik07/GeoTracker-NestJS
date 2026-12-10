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
        data: {"result": {"minY": 48.0, "minX": 0.0, "maxY": 1125.0, "series": [{"data": [[0.0, 48.0], [0.1, 67.0], [0.2, 74.0], [0.3, 85.0], [0.4, 93.0], [0.5, 98.0], [0.6, 103.0], [0.7, 109.0], [0.8, 114.0], [0.9, 117.0], [1.0, 124.0], [1.1, 128.0], [1.2, 132.0], [1.3, 140.0], [1.4, 145.0], [1.5, 148.0], [1.6, 152.0], [1.7, 156.0], [1.8, 159.0], [1.9, 162.0], [2.0, 166.0], [2.1, 170.0], [2.2, 173.0], [2.3, 177.0], [2.4, 180.0], [2.5, 184.0], [2.6, 189.0], [2.7, 194.0], [2.8, 200.0], [2.9, 204.0], [3.0, 211.0], [3.1, 216.0], [3.2, 223.0], [3.3, 227.0], [3.4, 231.0], [3.5, 233.0], [3.6, 236.0], [3.7, 240.0], [3.8, 243.0], [3.9, 247.0], [4.0, 253.0], [4.1, 258.0], [4.2, 269.0], [4.3, 276.0], [4.4, 288.0], [4.5, 291.0], [4.6, 294.0], [4.7, 297.0], [4.8, 301.0], [4.9, 303.0], [5.0, 308.0], [5.1, 311.0], [5.2, 313.0], [5.3, 316.0], [5.4, 319.0], [5.5, 320.0], [5.6, 321.0], [5.7, 322.0], [5.8, 323.0], [5.9, 325.0], [6.0, 325.0], [6.1, 326.0], [6.2, 327.0], [6.3, 328.0], [6.4, 329.0], [6.5, 329.0], [6.6, 330.0], [6.7, 330.0], [6.8, 331.0], [6.9, 331.0], [7.0, 332.0], [7.1, 333.0], [7.2, 333.0], [7.3, 333.0], [7.4, 334.0], [7.5, 334.0], [7.6, 335.0], [7.7, 336.0], [7.8, 336.0], [7.9, 337.0], [8.0, 338.0], [8.1, 339.0], [8.2, 339.0], [8.3, 340.0], [8.4, 341.0], [8.5, 342.0], [8.6, 342.0], [8.7, 343.0], [8.8, 343.0], [8.9, 344.0], [9.0, 344.0], [9.1, 345.0], [9.2, 345.0], [9.3, 346.0], [9.4, 346.0], [9.5, 347.0], [9.6, 347.0], [9.7, 348.0], [9.8, 348.0], [9.9, 348.0], [10.0, 349.0], [10.1, 349.0], [10.2, 350.0], [10.3, 350.0], [10.4, 351.0], [10.5, 351.0], [10.6, 351.0], [10.7, 352.0], [10.8, 352.0], [10.9, 352.0], [11.0, 353.0], [11.1, 353.0], [11.2, 354.0], [11.3, 354.0], [11.4, 354.0], [11.5, 354.0], [11.6, 355.0], [11.7, 355.0], [11.8, 355.0], [11.9, 356.0], [12.0, 356.0], [12.1, 356.0], [12.2, 356.0], [12.3, 357.0], [12.4, 357.0], [12.5, 357.0], [12.6, 358.0], [12.7, 358.0], [12.8, 358.0], [12.9, 359.0], [13.0, 359.0], [13.1, 359.0], [13.2, 359.0], [13.3, 360.0], [13.4, 360.0], [13.5, 360.0], [13.6, 360.0], [13.7, 361.0], [13.8, 361.0], [13.9, 361.0], [14.0, 361.0], [14.1, 362.0], [14.2, 362.0], [14.3, 362.0], [14.4, 362.0], [14.5, 362.0], [14.6, 362.0], [14.7, 363.0], [14.8, 363.0], [14.9, 363.0], [15.0, 363.0], [15.1, 363.0], [15.2, 364.0], [15.3, 364.0], [15.4, 364.0], [15.5, 364.0], [15.6, 364.0], [15.7, 365.0], [15.8, 365.0], [15.9, 365.0], [16.0, 365.0], [16.1, 365.0], [16.2, 365.0], [16.3, 365.0], [16.4, 366.0], [16.5, 366.0], [16.6, 366.0], [16.7, 366.0], [16.8, 367.0], [16.9, 367.0], [17.0, 367.0], [17.1, 367.0], [17.2, 367.0], [17.3, 368.0], [17.4, 368.0], [17.5, 368.0], [17.6, 368.0], [17.7, 368.0], [17.8, 369.0], [17.9, 369.0], [18.0, 369.0], [18.1, 369.0], [18.2, 370.0], [18.3, 370.0], [18.4, 370.0], [18.5, 370.0], [18.6, 371.0], [18.7, 371.0], [18.8, 371.0], [18.9, 371.0], [19.0, 371.0], [19.1, 372.0], [19.2, 372.0], [19.3, 372.0], [19.4, 372.0], [19.5, 372.0], [19.6, 372.0], [19.7, 373.0], [19.8, 373.0], [19.9, 373.0], [20.0, 373.0], [20.1, 374.0], [20.2, 374.0], [20.3, 374.0], [20.4, 374.0], [20.5, 375.0], [20.6, 375.0], [20.7, 375.0], [20.8, 375.0], [20.9, 375.0], [21.0, 376.0], [21.1, 376.0], [21.2, 376.0], [21.3, 376.0], [21.4, 376.0], [21.5, 377.0], [21.6, 377.0], [21.7, 377.0], [21.8, 377.0], [21.9, 377.0], [22.0, 378.0], [22.1, 378.0], [22.2, 378.0], [22.3, 378.0], [22.4, 378.0], [22.5, 379.0], [22.6, 379.0], [22.7, 379.0], [22.8, 379.0], [22.9, 379.0], [23.0, 380.0], [23.1, 380.0], [23.2, 380.0], [23.3, 380.0], [23.4, 381.0], [23.5, 381.0], [23.6, 381.0], [23.7, 381.0], [23.8, 382.0], [23.9, 382.0], [24.0, 382.0], [24.1, 382.0], [24.2, 383.0], [24.3, 383.0], [24.4, 383.0], [24.5, 383.0], [24.6, 383.0], [24.7, 384.0], [24.8, 384.0], [24.9, 384.0], [25.0, 384.0], [25.1, 384.0], [25.2, 385.0], [25.3, 385.0], [25.4, 385.0], [25.5, 385.0], [25.6, 385.0], [25.7, 386.0], [25.8, 386.0], [25.9, 386.0], [26.0, 386.0], [26.1, 386.0], [26.2, 386.0], [26.3, 387.0], [26.4, 387.0], [26.5, 387.0], [26.6, 387.0], [26.7, 387.0], [26.8, 388.0], [26.9, 388.0], [27.0, 388.0], [27.1, 388.0], [27.2, 388.0], [27.3, 388.0], [27.4, 389.0], [27.5, 389.0], [27.6, 389.0], [27.7, 389.0], [27.8, 389.0], [27.9, 390.0], [28.0, 390.0], [28.1, 390.0], [28.2, 390.0], [28.3, 390.0], [28.4, 391.0], [28.5, 391.0], [28.6, 391.0], [28.7, 391.0], [28.8, 391.0], [28.9, 392.0], [29.0, 392.0], [29.1, 392.0], [29.2, 392.0], [29.3, 393.0], [29.4, 393.0], [29.5, 393.0], [29.6, 393.0], [29.7, 393.0], [29.8, 393.0], [29.9, 394.0], [30.0, 394.0], [30.1, 394.0], [30.2, 394.0], [30.3, 395.0], [30.4, 395.0], [30.5, 395.0], [30.6, 395.0], [30.7, 395.0], [30.8, 396.0], [30.9, 396.0], [31.0, 396.0], [31.1, 396.0], [31.2, 397.0], [31.3, 397.0], [31.4, 397.0], [31.5, 397.0], [31.6, 398.0], [31.7, 398.0], [31.8, 398.0], [31.9, 398.0], [32.0, 398.0], [32.1, 399.0], [32.2, 399.0], [32.3, 399.0], [32.4, 399.0], [32.5, 399.0], [32.6, 400.0], [32.7, 400.0], [32.8, 400.0], [32.9, 400.0], [33.0, 401.0], [33.1, 401.0], [33.2, 401.0], [33.3, 401.0], [33.4, 401.0], [33.5, 402.0], [33.6, 402.0], [33.7, 402.0], [33.8, 402.0], [33.9, 403.0], [34.0, 403.0], [34.1, 403.0], [34.2, 403.0], [34.3, 404.0], [34.4, 404.0], [34.5, 404.0], [34.6, 404.0], [34.7, 404.0], [34.8, 405.0], [34.9, 405.0], [35.0, 405.0], [35.1, 405.0], [35.2, 406.0], [35.3, 406.0], [35.4, 406.0], [35.5, 406.0], [35.6, 407.0], [35.7, 407.0], [35.8, 407.0], [35.9, 407.0], [36.0, 408.0], [36.1, 408.0], [36.2, 408.0], [36.3, 408.0], [36.4, 409.0], [36.5, 409.0], [36.6, 409.0], [36.7, 410.0], [36.8, 410.0], [36.9, 410.0], [37.0, 411.0], [37.1, 411.0], [37.2, 411.0], [37.3, 412.0], [37.4, 412.0], [37.5, 412.0], [37.6, 412.0], [37.7, 413.0], [37.8, 413.0], [37.9, 413.0], [38.0, 414.0], [38.1, 414.0], [38.2, 414.0], [38.3, 415.0], [38.4, 415.0], [38.5, 416.0], [38.6, 416.0], [38.7, 416.0], [38.8, 416.0], [38.9, 417.0], [39.0, 417.0], [39.1, 417.0], [39.2, 418.0], [39.3, 418.0], [39.4, 418.0], [39.5, 418.0], [39.6, 419.0], [39.7, 419.0], [39.8, 419.0], [39.9, 419.0], [40.0, 420.0], [40.1, 420.0], [40.2, 420.0], [40.3, 420.0], [40.4, 421.0], [40.5, 421.0], [40.6, 421.0], [40.7, 421.0], [40.8, 422.0], [40.9, 422.0], [41.0, 422.0], [41.1, 423.0], [41.2, 423.0], [41.3, 423.0], [41.4, 423.0], [41.5, 424.0], [41.6, 424.0], [41.7, 424.0], [41.8, 424.0], [41.9, 425.0], [42.0, 425.0], [42.1, 425.0], [42.2, 426.0], [42.3, 426.0], [42.4, 426.0], [42.5, 426.0], [42.6, 427.0], [42.7, 427.0], [42.8, 428.0], [42.9, 428.0], [43.0, 428.0], [43.1, 429.0], [43.2, 429.0], [43.3, 429.0], [43.4, 430.0], [43.5, 430.0], [43.6, 430.0], [43.7, 431.0], [43.8, 431.0], [43.9, 431.0], [44.0, 432.0], [44.1, 432.0], [44.2, 432.0], [44.3, 433.0], [44.4, 433.0], [44.5, 434.0], [44.6, 434.0], [44.7, 434.0], [44.8, 435.0], [44.9, 435.0], [45.0, 435.0], [45.1, 436.0], [45.2, 436.0], [45.3, 436.0], [45.4, 437.0], [45.5, 437.0], [45.6, 437.0], [45.7, 437.0], [45.8, 438.0], [45.9, 438.0], [46.0, 438.0], [46.1, 439.0], [46.2, 439.0], [46.3, 439.0], [46.4, 440.0], [46.5, 440.0], [46.6, 440.0], [46.7, 440.0], [46.8, 441.0], [46.9, 441.0], [47.0, 442.0], [47.1, 442.0], [47.2, 442.0], [47.3, 443.0], [47.4, 443.0], [47.5, 443.0], [47.6, 444.0], [47.7, 444.0], [47.8, 444.0], [47.9, 445.0], [48.0, 445.0], [48.1, 445.0], [48.2, 446.0], [48.3, 446.0], [48.4, 446.0], [48.5, 447.0], [48.6, 447.0], [48.7, 447.0], [48.8, 448.0], [48.9, 448.0], [49.0, 449.0], [49.1, 449.0], [49.2, 449.0], [49.3, 450.0], [49.4, 450.0], [49.5, 450.0], [49.6, 451.0], [49.7, 451.0], [49.8, 451.0], [49.9, 452.0], [50.0, 452.0], [50.1, 452.0], [50.2, 453.0], [50.3, 453.0], [50.4, 454.0], [50.5, 454.0], [50.6, 454.0], [50.7, 454.0], [50.8, 455.0], [50.9, 455.0], [51.0, 455.0], [51.1, 455.0], [51.2, 456.0], [51.3, 456.0], [51.4, 457.0], [51.5, 457.0], [51.6, 458.0], [51.7, 458.0], [51.8, 458.0], [51.9, 458.0], [52.0, 459.0], [52.1, 459.0], [52.2, 459.0], [52.3, 459.0], [52.4, 460.0], [52.5, 460.0], [52.6, 460.0], [52.7, 461.0], [52.8, 461.0], [52.9, 461.0], [53.0, 462.0], [53.1, 462.0], [53.2, 462.0], [53.3, 463.0], [53.4, 463.0], [53.5, 463.0], [53.6, 463.0], [53.7, 464.0], [53.8, 464.0], [53.9, 465.0], [54.0, 465.0], [54.1, 465.0], [54.2, 466.0], [54.3, 466.0], [54.4, 466.0], [54.5, 467.0], [54.6, 467.0], [54.7, 468.0], [54.8, 468.0], [54.9, 468.0], [55.0, 468.0], [55.1, 469.0], [55.2, 469.0], [55.3, 469.0], [55.4, 470.0], [55.5, 470.0], [55.6, 471.0], [55.7, 471.0], [55.8, 471.0], [55.9, 472.0], [56.0, 472.0], [56.1, 472.0], [56.2, 473.0], [56.3, 473.0], [56.4, 473.0], [56.5, 473.0], [56.6, 474.0], [56.7, 474.0], [56.8, 474.0], [56.9, 475.0], [57.0, 475.0], [57.1, 476.0], [57.2, 476.0], [57.3, 476.0], [57.4, 477.0], [57.5, 477.0], [57.6, 477.0], [57.7, 478.0], [57.8, 478.0], [57.9, 478.0], [58.0, 479.0], [58.1, 479.0], [58.2, 479.0], [58.3, 479.0], [58.4, 480.0], [58.5, 480.0], [58.6, 480.0], [58.7, 481.0], [58.8, 481.0], [58.9, 481.0], [59.0, 481.0], [59.1, 482.0], [59.2, 482.0], [59.3, 482.0], [59.4, 483.0], [59.5, 483.0], [59.6, 483.0], [59.7, 484.0], [59.8, 484.0], [59.9, 484.0], [60.0, 485.0], [60.1, 485.0], [60.2, 485.0], [60.3, 486.0], [60.4, 486.0], [60.5, 487.0], [60.6, 487.0], [60.7, 487.0], [60.8, 488.0], [60.9, 488.0], [61.0, 489.0], [61.1, 489.0], [61.2, 489.0], [61.3, 490.0], [61.4, 490.0], [61.5, 490.0], [61.6, 491.0], [61.7, 491.0], [61.8, 491.0], [61.9, 492.0], [62.0, 492.0], [62.1, 493.0], [62.2, 493.0], [62.3, 493.0], [62.4, 494.0], [62.5, 494.0], [62.6, 495.0], [62.7, 495.0], [62.8, 495.0], [62.9, 496.0], [63.0, 496.0], [63.1, 496.0], [63.2, 497.0], [63.3, 497.0], [63.4, 497.0], [63.5, 498.0], [63.6, 498.0], [63.7, 499.0], [63.8, 499.0], [63.9, 500.0], [64.0, 500.0], [64.1, 500.0], [64.2, 501.0], [64.3, 501.0], [64.4, 502.0], [64.5, 502.0], [64.6, 502.0], [64.7, 502.0], [64.8, 503.0], [64.9, 503.0], [65.0, 504.0], [65.1, 504.0], [65.2, 504.0], [65.3, 505.0], [65.4, 505.0], [65.5, 505.0], [65.6, 506.0], [65.7, 506.0], [65.8, 507.0], [65.9, 507.0], [66.0, 508.0], [66.1, 508.0], [66.2, 508.0], [66.3, 509.0], [66.4, 509.0], [66.5, 509.0], [66.6, 510.0], [66.7, 510.0], [66.8, 510.0], [66.9, 511.0], [67.0, 511.0], [67.1, 511.0], [67.2, 512.0], [67.3, 512.0], [67.4, 512.0], [67.5, 513.0], [67.6, 513.0], [67.7, 513.0], [67.8, 514.0], [67.9, 514.0], [68.0, 515.0], [68.1, 515.0], [68.2, 515.0], [68.3, 516.0], [68.4, 516.0], [68.5, 516.0], [68.6, 517.0], [68.7, 517.0], [68.8, 518.0], [68.9, 518.0], [69.0, 519.0], [69.1, 519.0], [69.2, 519.0], [69.3, 519.0], [69.4, 520.0], [69.5, 520.0], [69.6, 520.0], [69.7, 520.0], [69.8, 521.0], [69.9, 521.0], [70.0, 521.0], [70.1, 522.0], [70.2, 522.0], [70.3, 522.0], [70.4, 523.0], [70.5, 523.0], [70.6, 524.0], [70.7, 524.0], [70.8, 525.0], [70.9, 525.0], [71.0, 525.0], [71.1, 525.0], [71.2, 526.0], [71.3, 527.0], [71.4, 527.0], [71.5, 527.0], [71.6, 528.0], [71.7, 528.0], [71.8, 529.0], [71.9, 529.0], [72.0, 530.0], [72.1, 530.0], [72.2, 530.0], [72.3, 531.0], [72.4, 531.0], [72.5, 532.0], [72.6, 532.0], [72.7, 533.0], [72.8, 533.0], [72.9, 534.0], [73.0, 534.0], [73.1, 534.0], [73.2, 535.0], [73.3, 535.0], [73.4, 536.0], [73.5, 536.0], [73.6, 537.0], [73.7, 537.0], [73.8, 538.0], [73.9, 538.0], [74.0, 539.0], [74.1, 539.0], [74.2, 540.0], [74.3, 540.0], [74.4, 541.0], [74.5, 541.0], [74.6, 542.0], [74.7, 542.0], [74.8, 542.0], [74.9, 543.0], [75.0, 543.0], [75.1, 544.0], [75.2, 544.0], [75.3, 545.0], [75.4, 545.0], [75.5, 546.0], [75.6, 546.0], [75.7, 547.0], [75.8, 547.0], [75.9, 547.0], [76.0, 548.0], [76.1, 548.0], [76.2, 549.0], [76.3, 549.0], [76.4, 550.0], [76.5, 551.0], [76.6, 552.0], [76.7, 552.0], [76.8, 553.0], [76.9, 553.0], [77.0, 554.0], [77.1, 555.0], [77.2, 555.0], [77.3, 556.0], [77.4, 557.0], [77.5, 557.0], [77.6, 558.0], [77.7, 558.0], [77.8, 559.0], [77.9, 560.0], [78.0, 561.0], [78.1, 561.0], [78.2, 562.0], [78.3, 563.0], [78.4, 564.0], [78.5, 565.0], [78.6, 565.0], [78.7, 566.0], [78.8, 567.0], [78.9, 568.0], [79.0, 569.0], [79.1, 570.0], [79.2, 570.0], [79.3, 571.0], [79.4, 572.0], [79.5, 573.0], [79.6, 574.0], [79.7, 575.0], [79.8, 576.0], [79.9, 576.0], [80.0, 577.0], [80.1, 579.0], [80.2, 579.0], [80.3, 580.0], [80.4, 581.0], [80.5, 582.0], [80.6, 582.0], [80.7, 583.0], [80.8, 584.0], [80.9, 584.0], [81.0, 586.0], [81.1, 586.0], [81.2, 587.0], [81.3, 588.0], [81.4, 589.0], [81.5, 590.0], [81.6, 591.0], [81.7, 592.0], [81.8, 594.0], [81.9, 596.0], [82.0, 597.0], [82.1, 598.0], [82.2, 599.0], [82.3, 600.0], [82.4, 602.0], [82.5, 603.0], [82.6, 605.0], [82.7, 606.0], [82.8, 608.0], [82.9, 609.0], [83.0, 610.0], [83.1, 611.0], [83.2, 613.0], [83.3, 614.0], [83.4, 616.0], [83.5, 618.0], [83.6, 620.0], [83.7, 622.0], [83.8, 624.0], [83.9, 625.0], [84.0, 627.0], [84.1, 628.0], [84.2, 629.0], [84.3, 630.0], [84.4, 631.0], [84.5, 632.0], [84.6, 634.0], [84.7, 635.0], [84.8, 637.0], [84.9, 639.0], [85.0, 640.0], [85.1, 642.0], [85.2, 644.0], [85.3, 644.0], [85.4, 646.0], [85.5, 649.0], [85.6, 650.0], [85.7, 651.0], [85.8, 653.0], [85.9, 655.0], [86.0, 657.0], [86.1, 660.0], [86.2, 661.0], [86.3, 664.0], [86.4, 665.0], [86.5, 667.0], [86.6, 668.0], [86.7, 670.0], [86.8, 671.0], [86.9, 673.0], [87.0, 674.0], [87.1, 676.0], [87.2, 678.0], [87.3, 680.0], [87.4, 682.0], [87.5, 684.0], [87.6, 686.0], [87.7, 687.0], [87.8, 689.0], [87.9, 691.0], [88.0, 693.0], [88.1, 694.0], [88.2, 695.0], [88.3, 696.0], [88.4, 698.0], [88.5, 699.0], [88.6, 700.0], [88.7, 702.0], [88.8, 704.0], [88.9, 706.0], [89.0, 708.0], [89.1, 710.0], [89.2, 712.0], [89.3, 714.0], [89.4, 716.0], [89.5, 717.0], [89.6, 720.0], [89.7, 722.0], [89.8, 724.0], [89.9, 725.0], [90.0, 727.0], [90.1, 729.0], [90.2, 730.0], [90.3, 731.0], [90.4, 733.0], [90.5, 734.0], [90.6, 736.0], [90.7, 737.0], [90.8, 739.0], [90.9, 740.0], [91.0, 742.0], [91.1, 743.0], [91.2, 746.0], [91.3, 747.0], [91.4, 748.0], [91.5, 750.0], [91.6, 752.0], [91.7, 753.0], [91.8, 754.0], [91.9, 756.0], [92.0, 758.0], [92.1, 760.0], [92.2, 762.0], [92.3, 764.0], [92.4, 766.0], [92.5, 767.0], [92.6, 769.0], [92.7, 771.0], [92.8, 772.0], [92.9, 773.0], [93.0, 775.0], [93.1, 776.0], [93.2, 777.0], [93.3, 779.0], [93.4, 782.0], [93.5, 784.0], [93.6, 786.0], [93.7, 788.0], [93.8, 791.0], [93.9, 792.0], [94.0, 793.0], [94.1, 795.0], [94.2, 796.0], [94.3, 797.0], [94.4, 799.0], [94.5, 800.0], [94.6, 802.0], [94.7, 803.0], [94.8, 805.0], [94.9, 806.0], [95.0, 808.0], [95.1, 810.0], [95.2, 811.0], [95.3, 812.0], [95.4, 812.0], [95.5, 814.0], [95.6, 815.0], [95.7, 816.0], [95.8, 817.0], [95.9, 819.0], [96.0, 820.0], [96.1, 822.0], [96.2, 823.0], [96.3, 825.0], [96.4, 828.0], [96.5, 832.0], [96.6, 833.0], [96.7, 835.0], [96.8, 838.0], [96.9, 840.0], [97.0, 842.0], [97.1, 843.0], [97.2, 844.0], [97.3, 847.0], [97.4, 849.0], [97.5, 850.0], [97.6, 852.0], [97.7, 853.0], [97.8, 854.0], [97.9, 855.0], [98.0, 857.0], [98.1, 858.0], [98.2, 860.0], [98.3, 862.0], [98.4, 864.0], [98.5, 866.0], [98.6, 867.0], [98.7, 869.0], [98.8, 871.0], [98.9, 874.0], [99.0, 876.0], [99.1, 878.0], [99.2, 881.0], [99.3, 883.0], [99.4, 887.0], [99.5, 896.0], [99.6, 912.0], [99.7, 918.0], [99.8, 932.0], [99.9, 950.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 3740.0, "series": [{"data": [[0.0, 66.0], [1100.0, 4.0], [600.0, 753.0], [300.0, 3311.0], [700.0, 699.0], [400.0, 3740.0], [200.0, 235.0], [100.0, 266.0], [800.0, 608.0], [900.0, 52.0], [500.0, 2194.0], [1000.0, 1.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 4281.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 7648.0, "series": [{"data": [[0.0, 7648.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 4281.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 10.25974025974026, "minX": 1.79685408E12, "maxY": 49.78910278446203, "series": [{"data": [[1.79685414E12, 47.50977792509109], [1.79685408E12, 10.25974025974026], [1.7968542E12, 49.78910278446203]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968542E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 97.375, "minX": 1.0, "maxY": 563.1428571428571, "series": [{"data": [[2.0, 387.0], [3.0, 388.0], [4.0, 393.0], [5.0, 395.0], [6.0, 401.0], [7.0, 403.375], [8.0, 154.28571428571428], [9.0, 130.07692307692307], [10.0, 152.0], [11.0, 196.05882352941177], [12.0, 97.375], [13.0, 188.5714285714286], [14.0, 146.11111111111114], [15.0, 263.37499999999994], [16.0, 134.57692307692307], [17.0, 225.31578947368422], [18.0, 131.32], [19.0, 213.05555555555554], [20.0, 147.2], [21.0, 194.9565217391304], [22.0, 177.95454545454547], [23.0, 187.41666666666666], [24.0, 227.53571428571428], [25.0, 172.83333333333331], [26.0, 181.3125], [27.0, 186.61904761904762], [28.0, 294.94117647058823], [29.0, 272.2413793103448], [30.0, 240.80952380952385], [31.0, 260.37931034482756], [32.0, 255.08695652173913], [33.0, 252.89999999999995], [34.0, 301.20000000000005], [35.0, 357.0], [36.0, 563.1428571428571], [37.0, 432.60869565217394], [38.0, 327.3913043478261], [39.0, 329.40740740740745], [40.0, 310.64000000000004], [41.0, 351.6315789473684], [42.0, 400.3333333333333], [43.0, 353.14814814814815], [44.0, 358.17391304347825], [45.0, 369.5217391304348], [46.0, 417.4347826086956], [47.0, 446.29411764705884], [48.0, 496.4782608695652], [49.0, 464.79999999999995], [50.0, 499.6724827335516], [1.0, 519.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.381004275295695, 482.1163551010152]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 224.58333333333334, "minX": 1.79685408E12, "maxY": 823508.55, "series": [{"data": [[1.79685414E12, 823508.55], [1.79685408E12, 10508.583333333334], [1.7968542E12, 794027.2833333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685414E12, 17599.166666666668], [1.79685408E12, 224.58333333333334], [1.7968542E12, 16969.166666666668]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968542E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 146.9220779220779, "minX": 1.79685408E12, "maxY": 497.4314197318663, "series": [{"data": [[1.79685414E12, 471.6269472986403], [1.79685408E12, 146.9220779220779], [1.7968542E12, 497.4314197318663]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968542E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 146.75324675324683, "minX": 1.79685408E12, "maxY": 497.4247163973873, "series": [{"data": [[1.79685414E12, 471.6009280742465], [1.79685408E12, 146.75324675324683], [1.7968542E12, 497.4247163973873]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968542E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 1.8647663241630719, "minX": 1.79685408E12, "maxY": 32.64935064935066, "series": [{"data": [[1.79685414E12, 1.8647663241630719], [1.79685408E12, 32.64935064935066], [1.7968542E12, 1.9455139223100621]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968542E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 48.0, "minX": 1.79685408E12, "maxY": 1125.0, "series": [{"data": [[1.79685414E12, 1100.0], [1.79685408E12, 712.0], [1.7968542E12, 1125.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685414E12, 713.0], [1.79685408E12, 302.60000000000065], [1.7968542E12, 740.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685414E12, 859.6499999999996], [1.79685408E12, 712.0], [1.7968542E12, 889.8100000000004]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685414E12, 800.0], [1.79685408E12, 497.4], [1.7968542E12, 819.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685414E12, 56.0], [1.79685408E12, 48.0], [1.7968542E12, 286.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685414E12, 452.0], [1.79685408E12, 103.0], [1.7968542E12, 454.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968542E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 171.0, "minX": 7.0, "maxY": 853.5, "series": [{"data": [[7.0, 490.0], [54.0, 845.5], [57.0, 768.0], [58.0, 853.5], [61.0, 834.0], [65.0, 775.0], [66.0, 819.5], [67.0, 733.0], [70.0, 605.0], [68.0, 709.0], [69.0, 741.0], [73.0, 654.5], [74.0, 839.5], [77.0, 581.5], [79.0, 655.0], [82.0, 479.0], [83.0, 604.0], [85.0, 472.0], [86.0, 582.0], [87.0, 455.0], [91.0, 510.0], [89.0, 547.0], [92.0, 490.5], [95.0, 532.0], [94.0, 565.5], [93.0, 534.0], [99.0, 475.5], [97.0, 520.0], [96.0, 433.0], [98.0, 541.0], [101.0, 542.0], [103.0, 506.5], [100.0, 518.5], [102.0, 414.0], [104.0, 449.0], [105.0, 437.0], [107.0, 472.0], [106.0, 468.0], [108.0, 476.5], [110.0, 438.5], [111.0, 468.5], [114.0, 376.0], [113.0, 454.0], [112.0, 460.0], [115.0, 399.0], [116.0, 329.5], [117.0, 385.0], [118.0, 405.0], [119.0, 417.0], [121.0, 390.0], [120.0, 370.0], [123.0, 365.0], [125.0, 379.5], [127.0, 391.0], [126.0, 412.0], [129.0, 171.0], [132.0, 380.0], [131.0, 364.0], [133.0, 372.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 133.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 171.0, "minX": 7.0, "maxY": 853.5, "series": [{"data": [[7.0, 490.0], [54.0, 845.5], [57.0, 768.0], [58.0, 853.5], [61.0, 834.0], [65.0, 775.0], [66.0, 819.5], [67.0, 733.0], [70.0, 605.0], [68.0, 709.0], [69.0, 741.0], [73.0, 654.5], [74.0, 839.5], [77.0, 581.5], [79.0, 655.0], [82.0, 479.0], [83.0, 604.0], [85.0, 472.0], [86.0, 582.0], [87.0, 455.0], [91.0, 510.0], [89.0, 547.0], [92.0, 490.5], [95.0, 532.0], [94.0, 565.5], [93.0, 534.0], [99.0, 475.5], [97.0, 520.0], [96.0, 433.0], [98.0, 541.0], [101.0, 542.0], [103.0, 506.5], [100.0, 518.5], [102.0, 414.0], [104.0, 449.0], [105.0, 437.0], [107.0, 472.0], [106.0, 468.0], [108.0, 476.5], [110.0, 438.5], [111.0, 468.5], [114.0, 376.0], [113.0, 454.0], [112.0, 460.0], [115.0, 399.0], [116.0, 329.5], [117.0, 385.0], [118.0, 405.0], [119.0, 417.0], [121.0, 390.0], [120.0, 370.0], [123.0, 365.0], [125.0, 379.5], [127.0, 391.0], [126.0, 412.0], [129.0, 171.0], [132.0, 380.0], [131.0, 364.0], [133.0, 372.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 133.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 1.5, "minX": 1.79685408E12, "maxY": 101.18333333333334, "series": [{"data": [[1.79685414E12, 101.18333333333334], [1.79685408E12, 1.5], [1.7968542E12, 96.13333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968542E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 1.2833333333333334, "minX": 1.79685408E12, "maxY": 100.56666666666666, "series": [{"data": [[1.79685414E12, 100.56666666666666], [1.79685408E12, 1.2833333333333334], [1.7968542E12, 96.96666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968542E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 1.2833333333333334, "minX": 1.79685408E12, "maxY": 100.56666666666666, "series": [{"data": [[1.79685414E12, 100.56666666666666], [1.79685408E12, 1.2833333333333334], [1.7968542E12, 96.96666666666667]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968542E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 1.2833333333333334, "minX": 1.79685408E12, "maxY": 100.56666666666666, "series": [{"data": [[1.79685414E12, 100.56666666666666], [1.79685408E12, 1.2833333333333334], [1.7968542E12, 96.96666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968542E12, "title": "Total Transactions Per Second"}},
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

